import { formatDaily } from "./format";

const C = {
  ink: [24, 35, 61],
  soft: [59, 70, 96],
  muted: [102, 112, 133],
  line: [216, 222, 216],
  route: [14, 124, 102],
  routeSoft: [226, 241, 236],
  signal: [232, 163, 61],
  signalSoft: [251, 240, 220],
  danger: [180, 35, 24],
  paper: [243, 245, 241],
  white: [255, 255, 255],
};

const DEMAND = { High: "High demand", Medium: "Steady demand", Low: "Limited demand", Unknown: "No data yet" };
const PRIORITY = { Must: "MUST", Should: "SHOULD", Nice: "NICE" };
const PRIORITY_COLOR = { Must: C.danger, Should: C.route, Nice: C.muted };

// default jsPDF fonts are latin-1 only, smart quotes and emojis break the text
function safe(text) {
  return String(text ?? "")
    .replace(/[‘’‚′]/g, "'")
    .replace(/[“”„″]/g, '"')
    .replace(/[–—−]/g, "-")
    .replace(/…/g, "...")
    .replace(/[•●]/g, "-")
    .replace(/ /g, " ")
    .replace(/[^\u0009\u000A\u000D -~¡-ÿ]/g, "")
    .trim();
}

export async function downloadPlanPdf({ result, name, provider }) {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "mm", format: "a4", compress: true });

  const W = doc.internal.pageSize.getWidth();
  const H = doc.internal.pageSize.getHeight();
  const M = 16;
  const CW = W - M * 2;
  const BOTTOM = H - 18;
  let y = M;

  const first = safe(name).split(" ")[0];
  const owner = first ? `${first}'s` : "Your";
  const date = new Date(result.generatedAt || Date.now()).toLocaleDateString("en-GB", {
    day: "numeric", month: "long", year: "numeric",
  });

  const lh = (size, k = 1.42) => size * 0.3528 * k;
  const font = (style = "normal", size = 10.5, color = C.ink) => {
    doc.setFont("helvetica", style);
    doc.setFontSize(size);
    doc.setTextColor(...color);
  };
  const ensure = (h) => {
    if (y + h > BOTTOM) {
      doc.addPage();
      y = M;
    }
  };
  const para = (text, { size = 10.5, style = "normal", color = C.soft, x = M, width = CW, gap = 2 } = {}) => {
    const t = safe(text);
    if (!t) return;
    font(style, size, color);
    const lines = doc.splitTextToSize(t, width);
    lines.forEach((line) => {
      ensure(lh(size));
      doc.text(line, x, y + lh(size) * 0.75);
      y += lh(size);
    });
    y += gap;
  };
  const heading = (text, { size = 13, color = C.ink, gap = 3 } = {}) => {
    ensure(lh(size) + 14);
    font("bold", size, color);
    doc.text(safe(text), M, y + lh(size) * 0.75);
    y += lh(size) + gap;
  };
  const label = (text, color = C.route) => {
    ensure(10);
    font("bold", 8, color);
    doc.setCharSpace(0.4);
    doc.text(safe(text).toUpperCase(), M, y + 3);
    doc.setCharSpace(0);
    y += 6;
  };
  const bullets = (items, { color = C.route, size = 10.5 } = {}) => {
    items.forEach((item) => {
      const t = safe(item);
      if (!t) return;
      font("normal", size, C.soft);
      const lines = doc.splitTextToSize(t, CW - 7);
      ensure(lh(size) * Math.min(lines.length, 2));
      doc.setFillColor(...color);
      doc.circle(M + 1.5, y + lh(size) * 0.5, 0.9, "F");
      lines.forEach((line) => {
        ensure(lh(size));
        doc.text(line, M + 6, y + lh(size) * 0.75);
        y += lh(size);
      });
      y += 1.4;
    });
    y += 1.5;
  };
  const divider = () => {
    ensure(8);
    doc.setDrawColor(...C.line);
    doc.setLineWidth(0.3);
    doc.line(M, y + 2, W - M, y + 2);
    y += 7;
  };
  const matchBar = (x, yy, w, pct, color = C.route) => {
    doc.setFillColor(...C.paper);
    doc.roundedRect(x, yy, w, 2.2, 1.1, 1.1, "F");
    doc.setFillColor(...color);
    doc.roundedRect(x, yy, Math.max(2.2, (w * Math.min(100, Math.max(0, pct))) / 100), 2.2, 1.1, 1.1, "F");
  };
  const chips = (items, { fill = C.routeSoft, color = C.route } = {}) => {
    let x = M;
    font("bold", 9, color);
    const h = 6.4;
    ensure(h + 2);
    items.forEach((it) => {
      const t = safe(it);
      if (!t) return;
      const w = doc.getTextWidth(t) + 7;
      if (x + w > W - M) {
        x = M;
        y += h + 2;
        ensure(h + 2);
      }
      doc.setFillColor(...fill);
      doc.roundedRect(x, y, w, h, 3.2, 3.2, "F");
      doc.text(t, x + 3.5, y + 4.3);
      x += w + 2.5;
    });
    y += h + 4;
  };
  const boxed = (text, { fill, bar, size = 10.5 }) => {
    const t = safe(text);
    if (!t) return;
    font("normal", size, C.ink);
    const lines = doc.splitTextToSize(t, CW - 12);
    const h = lines.length * lh(size) + 8;
    ensure(h + 3);
    doc.setFillColor(...fill);
    doc.roundedRect(M, y, CW, h, 2, 2, "F");
    doc.setFillColor(...bar);
    doc.rect(M, y, 1.4, h, "F");
    lines.forEach((line, i) => doc.text(line, M + 6, y + 4 + lh(size) * (i + 0.75)));
    y += h + 5;
  };

  doc.setFillColor(...C.ink);
  doc.rect(0, 0, W, 64, "F");
  doc.setDrawColor(...C.route);
  doc.setLineWidth(1.1);
  doc.circle(M + 3, 17, 3, "S");
  doc.setFillColor(...C.signal);
  doc.circle(M + 3, 17, 1.2, "F");
  font("bold", 10, C.white);
  doc.text("Career Route", M + 9, 18.4);
  font("normal", 9, [201, 210, 227]);
  doc.text(safe(date), W - M, 18.4, { align: "right" });

  font("bold", 26, C.white);
  doc.text(`${owner} Career Plan`, M, 38);
  font("normal", 11, [201, 210, 227]);
  doc.text("Personal career guidance for a Computer Science journey", M, 47);
  doc.setDrawColor(...C.route);
  doc.setLineWidth(1.6);
  doc.line(M, 56, M + 40, 56);
  doc.setFillColor(...C.signal);
  doc.circle(M + 42, 56, 1.8, "F");
  y = 74;

  if (result.persona?.title) {
    const tagLines = doc.splitTextToSize(safe(result.persona.tagline), CW - 14);
    const h = 18 + tagLines.length * lh(10.5);
    doc.setFillColor(...C.signalSoft);
    doc.roundedRect(M, y, CW, h, 3, 3, "F");
    font("bold", 8, [154, 106, 18]);
    doc.setCharSpace(0.4);
    doc.text("YOUR CAREER PERSONA", M + 7, y + 7);
    doc.setCharSpace(0);
    font("bold", 17, C.ink);
    doc.text(safe(result.persona.title), M + 7, y + 14.5);
    font("normal", 10.5, C.soft);
    tagLines.forEach((l, i) => doc.text(l, M + 7, y + 20 + lh(10.5) * i));
    y += h + 6;
  }

  if (result.strengths?.length) {
    label("Your strengths");
    chips(result.strengths);
  }

  label("Summary");
  para(result.summary, { color: C.ink, size: 11 });
  if (result.influenceNote) boxed(result.influenceNote, { fill: C.signalSoft, bar: C.signal, size: 10 });

  label("Your top matches");
  result.topCareers.forEach((c, i) => {
    ensure(14);
    doc.setFillColor(...(i === 0 ? C.route : C.white));
    doc.setDrawColor(...C.route);
    doc.setLineWidth(0.5);
    doc.circle(M + 3.5, y + 4, 3.5, i === 0 ? "F" : "S");
    font("bold", 9, i === 0 ? C.white : C.route);
    doc.text(String(i + 1), M + 3.5, y + 5.3, { align: "center" });
    font("bold", 11.5, C.ink);
    doc.text(safe(c.title), M + 11, y + 4.6);
    font("bold", 10, C.route);
    doc.text(`${c.matchScore}% match`, W - M, y + 4.6, { align: "right" });
    font("normal", 9, C.muted);
    doc.text(`${DEMAND[c.marketDemand.level] || ""}  -  ${formatDaily(c.timeCommitment.dailyHours)}/day for ~${c.timeCommitment.totalMonths} months`, M + 11, y + 9.6);
    matchBar(W - M - 40, y + 7.6, 40, c.matchScore);
    y += 15;
  });

  result.topCareers.forEach((c, ci) => {
    doc.addPage();
    y = M;

    doc.setFillColor(...C.routeSoft);
    doc.roundedRect(M, y, CW, 24, 3, 3, "F");
    font("bold", 8, C.route);
    doc.setCharSpace(0.4);
    doc.text(`MATCH #${ci + 1}`, M + 7, y + 7.5);
    doc.setCharSpace(0);
    font("bold", 18, C.ink);
    const titleLines = doc.splitTextToSize(safe(c.title), CW - 50);
    doc.text(titleLines[0], M + 7, y + 16.5);
    font("bold", 20, C.route);
    doc.text(`${c.matchScore}%`, W - M - 7, y + 15, { align: "right" });
    font("normal", 8.5, C.muted);
    doc.text("match", W - M - 7, y + 20, { align: "right" });
    y += 31;

    const colW = (CW - 8) / 3;
    const facts = [
      ["Daily time", `${formatDaily(c.timeCommitment.dailyHours)}, ${c.timeCommitment.studyDays} days/wk`],
      ["Duration", `~${c.timeCommitment.totalMonths} months`],
      ["Market", DEMAND[c.marketDemand.level] || c.marketDemand.level],
    ];
    facts.forEach(([k, v], i) => {
      const x = M + i * (colW + 4);
      doc.setDrawColor(...C.line);
      doc.setLineWidth(0.3);
      doc.roundedRect(x, y, colW, 16, 2, 2, "S");
      font("normal", 8, C.muted);
      doc.text(k.toUpperCase(), x + 4, y + 5.6);
      font("bold", 12, C.ink);
      doc.text(safe(v), x + 4, y + 12.2);
    });
    y += 22;
    const hoursText = c.timeCommitment.estimatedHours
      ? `About ${c.timeCommitment.estimatedHours} focused hours in total to become job-ready. `
      : "";
    if (hoursText || c.timeCommitment.note) para(hoursText + (c.timeCommitment.note || ""), { size: 9.5, color: C.muted, gap: 3 });

    heading("Why it fits you");
    bullets(c.whyYou);

    if (c.dayInLife) {
      heading("A day in this job", { size: 11.5 });
      para(c.dayInLife, { gap: 4 });
    }

    divider();
    heading("What to learn");
    if (c.alreadyHave?.length) {
      para("You already know these, so they are skipped:", { size: 9.5, color: C.muted, gap: 1.5 });
      chips(c.alreadyHave, { fill: C.paper, color: C.soft });
    }
    c.skillsToLearn.forEach((s) => {
      font("normal", 9.5, C.muted);
      const why = doc.splitTextToSize(safe(s.why), CW - 26);
      ensure(6 + why.length * lh(9.5));
      font("bold", 7.5, PRIORITY_COLOR[s.priority] || C.route);
      doc.text(PRIORITY[s.priority] || s.priority, M, y + 4);
      font("bold", 10.5, C.ink);
      doc.text(safe(s.skill), M + 22, y + 4);
      y += 5.6;
      font("normal", 9.5, C.muted);
      why.forEach((l) => {
        doc.text(l, M + 22, y + 3);
        y += lh(9.5);
      });
      y += 2.4;
    });

    divider();
    heading("Your roadmap");
    c.roadmap.forEach((p, pi) => {
      font("normal", 10, C.soft);
      const topics = doc.splitTextToSize(safe(p.topics.join(", ")), CW - 12);
      const build = doc.splitTextToSize(safe(`Build: ${p.milestoneProject}`), CW - 12);
      const h = 11 + (topics.length + build.length) * lh(10);
      ensure(Math.min(h, 40));
      const top = y;
      doc.setFillColor(...(pi === 0 ? C.signal : C.white));
      doc.setDrawColor(...C.route);
      doc.setLineWidth(0.9);
      doc.circle(M + 2.6, y + 3, 2.4, "FD");
      font("bold", 11, C.ink);
      doc.text(safe(p.phase), M + 9, y + 4.2);
      font("bold", 9, C.route);
      doc.text(`${p.durationWeeks} weeks`, W - M, y + 4.2, { align: "right" });
      y += 8;
      font("normal", 10, C.soft);
      topics.forEach((l) => { ensure(lh(10)); doc.text(l, M + 9, y + 3); y += lh(10); });
      font("italic", 10, C.ink);
      build.forEach((l) => { ensure(lh(10)); doc.text(l, M + 9, y + 3); y += lh(10); });
      // skip the connector if the phase moved to a new page
      if (pi < c.roadmap.length - 1 && y > top) {
        doc.setDrawColor(...C.route);
        doc.setLineWidth(0.9);
        doc.line(M + 2.6, top + 5.6, M + 2.6, y + 3);
      }
      y += 4;
    });

    if (c.projects?.length) {
      divider();
      heading("Projects to build");
      c.projects.forEach((p, pi) => {
        font("normal", 10, C.soft);
        const desc = doc.splitTextToSize(safe(p.description), CW - 9);
        const skills = p.skills?.length ? doc.splitTextToSize(safe(p.skills.join(" - ")), CW - 9) : [];
        ensure(10 + (desc.length + skills.length) * lh(10));
        font("bold", 10, C.route);
        doc.text(String(pi + 1).padStart(2, "0"), M, y + 4.2);
        font("bold", 11, C.ink);
        doc.text(safe(p.title), M + 9, y + 4.2);
        font("bold", 7.5, C.muted);
        doc.text(safe(p.level).toUpperCase(), W - M, y + 4.2, { align: "right" });
        y += 7.5;
        font("normal", 10, C.soft);
        desc.forEach((l) => { ensure(lh(10)); doc.text(l, M + 9, y + 3); y += lh(10); });
        if (skills.length) {
          font("italic", 9, C.muted);
          skills.forEach((l) => { ensure(lh(9)); doc.text(l, M + 9, y + 3); y += lh(9); });
        }
        y += 3;
      });
    }

    if (c.resources?.length) {
      divider();
      heading("Learning resources", { size: 11.5 });
      c.resources.forEach((r) => {
        ensure(7);
        font("bold", 7.5, C.route);
        doc.text(safe(r.type).toUpperCase(), M, y + 4);
        const isLink = /^https:\/\//.test(r.url || "");
        font("normal", 10.5, isLink ? C.route : C.ink);
        // clickable in the PDF too, so a printed/downloaded plan still gets people started
        if (isLink) {
          doc.textWithLink(safe(r.name), M + 28, y + 4, { url: r.url });
          const w = doc.getTextWidth(safe(r.name));
          doc.setDrawColor(...C.route);
          doc.setLineWidth(0.2);
          doc.line(M + 28, y + 4.8, M + 28 + w, y + 4.8);
        } else {
          doc.text(safe(r.name), M + 28, y + 4);
        }
        y += 6.5;
      });
      y += 2;
    }

    divider();
    heading("Market picture", { size: 11.5 });
    label("In Pakistan", C.muted);
    para(c.marketDemand.pakistan, { gap: 3 });
    label("Remote and abroad", C.muted);
    para(c.marketDemand.remoteAbroad, { gap: 3 });
    if (c.marketDemand.commonRoles?.length) {
      label("Job titles to search", C.muted);
      chips(c.marketDemand.commonRoles, { fill: C.paper, color: C.ink });
    }
  });

  doc.addPage();
  y = M;
  if (result.nextSteps?.length) {
    heading("Start this week", { size: 16 });
    result.nextSteps.forEach((s) => {
      font("normal", 10.5, C.ink);
      const lines = doc.splitTextToSize(safe(s), CW - 10);
      ensure(lines.length * lh(10.5) + 3);
      doc.setDrawColor(...C.route);
      doc.setLineWidth(0.5);
      doc.roundedRect(M, y + 0.8, 4, 4, 0.8, 0.8, "S");
      lines.forEach((l) => {
        doc.text(l, M + 8, y + lh(10.5) * 0.75);
        y += lh(10.5);
      });
      y += 2.5;
    });
    y += 4;
  }
  if (result.avoid?.length) {
    heading("Probably not your path", { size: 13 });
    result.avoid.forEach((a) => {
      para(`${a.field}: ${a.reason}`, { gap: 2.5 });
    });
    y += 3;
  }

  divider();
  para(
    `This plan was generated by AI${provider ? ` (${provider})` : ""} from your answers. Market notes use data last updated ${result.marketDataUpdated || "recently"}. Treat it as a starting point: talk to seniors, check current job posts, and adjust as you learn.`,
    { size: 8.5, color: C.muted },
  );

  const pages = doc.getNumberOfPages();
  for (let i = 1; i <= pages; i++) {
    doc.setPage(i);
    font("normal", 8, C.muted);
    doc.text(`Career Route  -  ${owner} career plan`, M, H - 9);
    doc.text(`Page ${i} of ${pages}`, W - M, H - 9, { align: "right" });
  }

  doc.setProperties({
    title: `${owner} Career Plan`,
    subject: "Career plan",
    creator: "Career Route",
  });

  const slug = (first || "my").toLowerCase().replace(/[^a-z0-9]+/g, "-");
  doc.save(`${slug}-career-plan.pdf`);
}
