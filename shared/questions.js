// All questions live here. The client renders them and the server validates answers against them,
// so any option that isn't in this file gets rejected.
//
// types: single, multi (min/max), scale (1-5), text (optional, maxLength)
// showIf(answers) hides a section/question, clientOnly answers never get sent to the server
// renaming an option? update client/src/data/compass.js too

// usual BS CS courses (HEC outline)
const CS_COURSES = [
  "Programming / OOP",
  "Data Structures & Algorithms",
  "Discrete Math / Theory of Automata",
  "Digital Logic / COAL",
  "Operating Systems",
  "Computer Networks",
  "Databases",
  "Software Engineering",
  "Web Development",
  "Mobile Development",
  "AI / Machine Learning",
  "Math & Statistics",
  "HCI / UI Design",
  "Information Security",
  "Computer Graphics",
  "Compiler Construction",
  "Cloud / Parallel & Distributed Computing",
  "Data Mining / Big Data",
];

const DEGREES = [
  "Computer Science",
  "Software Engineering",
  "Artificial Intelligence",
  "Data Science",
  "Cyber Security",
  "Information Technology",
  "Computer Engineering",
];

const isInter = (a) => a.stage === "Intermediate student";
const isEarlyUni = (a) => a.stage === "University (1st–2nd year)";
const isWorking = (a) => a.stage === "Working professional";

export const isExclusiveOption = (opt) => /^None\b/.test(opt);

export const sections = [
  {
    id: "basic",
    short: "You",
    title: "Let's start with you",
    questions: [
      {
        id: "name",
        emoji: "👋",
        label: "What should we call you?",
        type: "text",
        maxLength: 30,
        placeholder: "Your first name",
        hint: "Only used on your plan and PDF. It never leaves your device.",
        clientOnly: true,
      },
      {
        id: "stage",
        emoji: "📍",
        label: "Where are you right now?",
        type: "single",
        required: true,
        options: [
          "Intermediate student",
          "University (1st–2nd year)",
          "University (3rd–4th year)",
          "Graduate",
          "Working professional",
        ],
      },
      {
        id: "currentWork",
        emoji: "💼",
        label: "What kind of work do you do now?",
        type: "single",
        showIf: isWorking,
        options: [
          "Software development",
          "QA / testing",
          "IT support / networking",
          "Data / analytics",
          "Design",
          "Teaching",
          "Non-tech job",
        ],
      },
    ],
  },

  {
    id: "intermediate",
    short: "Roots",
    title: "How it all started",
    questions: [
      {
        id: "interField",
        emoji: "🎒",
        label: "Which group did you study in intermediate?",
        type: "single",
        required: true,
        options: [
          "Computer Science (ICS)",
          "Pre-Engineering (FSc)",
          "Pre-Medical (FSc)",
          "Commerce (I.Com)",
          "Arts / Humanities (FA)",
          "A-Levels",
          "DAE / Diploma",
          "Other",
        ],
      },
      {
        id: "interReason",
        emoji: "🤔",
        label: "Honestly, why did you pick it?",
        type: "single",
        required: true,
        options: [
          "My own interest",
          "My family suggested it",
          "My friends were taking it",
          "Scope and job prospects",
          "Based on my marks / merit",
          "I had no clear idea",
        ],
      },
      {
        id: "interFavSubjects",
        emoji: "📚",
        label: "Which subjects did you actually enjoy?",
        type: "multi",
        min: 1,
        max: 3,
        required: true,
        hint: "Pick 1 to 3",
        showIf: (a) => isInter(a) || isEarlyUni(a),
        options: ["Mathematics", "Physics", "Computer Science", "Biology", "Chemistry", "English", "Accounting / Economics", "None really"],
      },
      {
        id: "targetDegree",
        emoji: "🎓",
        label: "Which degree are you thinking about?",
        type: "single",
        showIf: isInter,
        options: [...DEGREES, "Not decided yet"],
      },
    ],
  },

  {
    id: "university",
    short: "University",
    title: "Your university story",
    showIf: (a) => !isInter(a),
    questions: [
      {
        id: "degree",
        emoji: "🎓",
        label: "Which degree are you doing (or did you do)?",
        type: "single",
        required: true,
        options: [...DEGREES, "Other"],
      },
      {
        id: "degreeReason",
        emoji: "🧭",
        label: "And why this degree?",
        type: "single",
        required: true,
        options: [
          "My own interest",
          "My family suggested it",
          "My friends were taking it",
          "Scope and salary",
          "Got admission on merit in this one",
          "I had no clear idea",
        ],
      },
      {
        id: "likedCourses",
        emoji: "💚",
        label: "Which courses did you enjoy most?",
        type: "multi",
        min: 1,
        max: 3,
        required: true,
        hint: "Pick up to 3",
        options: CS_COURSES,
      },
      {
        id: "dislikedCourses",
        emoji: "😴",
        label: "Which ones felt boring or painful?",
        type: "multi",
        max: 3,
        hint: "Pick up to 3, or skip",
        options: CS_COURSES,
      },
      {
        id: "codingFeeling",
        emoji: "⌨️",
        label: "How do you feel about coding?",
        type: "scale",
        required: true,
        minLabel: "Not for me",
        maxLabel: "I love it",
      },
      {
        id: "groupRole",
        emoji: "👥",
        label: "In group projects, you are usually the one doing…",
        type: "single",
        options: [
          "Leading and coordinating",
          "Backend / logic coding",
          "UI and design",
          "Setup, deployment and servers",
          "Docs and presentation",
          "Testing and finding bugs",
          "Honestly, not much",
        ],
      },
      {
        id: "fypDomain",
        emoji: "🛠️",
        label: "What's your FYP / biggest project about?",
        type: "single",
        showIf: (a) => !isEarlyUni(a),
        options: [
          "Web App",
          "Mobile App",
          "AI / ML",
          "Data Analysis",
          "Security",
          "Game / AR-VR",
          "IoT / Robotics",
          "Cloud / DevOps",
          "Blockchain",
          "Business software / ERP",
          "Not started yet",
        ],
      },
      {
        id: "activities",
        emoji: "🏆",
        label: "Anything you've done outside class?",
        type: "multi",
        hint: "Select all that apply",
        options: [
          "Hackathons",
          "Competitive programming",
          "CTF / security challenges",
          "Tech society",
          "Freelancing",
          "Internship / job",
          "Open source",
          "Certifications",
          "None yet",
        ],
      },
    ],
  },

  {
    id: "skills",
    short: "Skills",
    title: "Your toolkit",
    questions: [
      {
        id: "currentSkills",
        emoji: "🧰",
        label: "Which of these do you already know?",
        type: "multi",
        hint: "Your roadmap will skip these",
        options: [
          "HTML/CSS", "JavaScript", "React", "Node.js", "PHP / Laravel", "WordPress / Shopify",
          "Python", "Java", "C / C++", "C# / .NET", "Flutter / Kotlin / Swift",
          "SQL", "MongoDB", "Figma", "Git", "Linux", "Docker", "Cloud (AWS / Azure)",
          "Networking (CCNA)", "Excel / Power BI", "TensorFlow / PyTorch", "Unity",
          "Arduino / Raspberry Pi", "None yet",
        ],
      },
      {
        id: "projectsCount",
        emoji: "🚀",
        label: "How many projects have you built on your own (outside class)?",
        type: "single",
        options: ["0", "1–2", "3–5", "5+"],
      },
    ],
  },

  {
    id: "style",
    short: "Vibe",
    title: "What makes you tick",
    questions: [
      {
        id: "buildPreference",
        emoji: "✨",
        label: "Which of these sound the most fun to you?",
        type: "multi",
        min: 1,
        max: 2,
        required: true,
        hint: "Pick up to 2. Don't overthink it.",
        options: [
          "Designing screens people use",
          "Building websites and app logic",
          "Making mobile apps",
          "Teaching machines to predict",
          "Finding stories in data",
          "Building data pipelines",
          "Hacking systems to secure them",
          "Running servers, networks and cloud",
          "Making games or 3D / AR-VR worlds",
          "Programming hardware, robots or IoT",
          "Building with blockchain / Web3",
          "Breaking software to find bugs",
          "Solving business problems with software",
          "Leading people and products",
          "Researching or teaching",
          "Writing and explaining tech",
        ],
      },
      {
        id: "mathComfort",
        emoji: "➗",
        label: "How comfortable are you with math and stats?",
        type: "scale",
        minLabel: "Not at all",
        maxLabel: "Very",
      },
      {
        id: "bugApproach",
        emoji: "🐛",
        label: "You're stuck on a problem for an hour. You…",
        type: "single",
        options: [
          "Keep going until I crack it",
          "Search or ask an AI tool",
          "Ask a friend",
          "Take a break and move on",
        ],
      },
      {
        id: "freeTime",
        emoji: "🎮",
        label: "What do you do in your free time?",
        type: "multi",
        max: 3,
        hint: "Pick up to 3",
        options: [
          "Gaming",
          "Drawing / design",
          "Puzzles / chess",
          "Fixing gadgets / PCs",
          "Building side projects",
          "Reading / writing",
          "Making content",
          "Crypto / trading",
          "Helping friends study",
          "Sports",
        ],
      },
    ],
  },

  {
    id: "goals",
    short: "Goals",
    title: "Where you want to go",
    questions: [
      {
        id: "priorities",
        emoji: "🎯",
        label: "What matters most to you in a career?",
        type: "multi",
        min: 1,
        max: 2,
        required: true,
        hint: "Pick your top 2",
        options: [
          "Good salary",
          "Job security",
          "Remote work",
          "Going abroad",
          "My own startup",
          "Research / higher studies",
        ],
      },
      {
        id: "plan",
        emoji: "🗺️",
        label: "What's your next big move?",
        type: "single",
        options: ["Get a job", "Freelancing", "Start a startup", "MS / PhD", "Switch my career", "Not sure yet"],
      },
      {
        id: "dailyLearningHours",
        emoji: "⏱️",
        label: "How much time can you give to learning every day?",
        type: "single",
        required: true,
        hint: "Be honest. Your timeline is built on this, with one rest day a week.",
        options: ["30 minutes", "1 hour", "2 hours", "3 hours", "4 hours or more"],
      },
      {
        id: "dream",
        emoji: "💭",
        label: "Any dream job or company in mind?",
        type: "text",
        maxLength: 120,
        placeholder: "e.g. Network engineer at a big telecom",
        hint: "Optional, but it makes your plan more personal.",
      },
    ],
  },
];

export const isVisible = (item, answers) => !item.showIf || item.showIf(answers);

export const visibleSections = (answers) =>
  sections
    .filter((s) => isVisible(s, answers))
    .map((s) => ({ ...s, questions: s.questions.filter((q) => isVisible(q, answers)) }))
    .filter((s) => s.questions.length > 0);

export const allQuestions = sections.flatMap((s) => s.questions);

// picking "None..." clears the rest, picking anything else clears "None..."
export function toggleMultiValue(q, current, opt) {
  const cur = Array.isArray(current) ? current : [];
  if (cur.includes(opt)) return cur.filter((v) => v !== opt);
  if (isExclusiveOption(opt)) return [opt];
  const base = cur.filter((v) => !isExclusiveOption(v));
  if (q.max === 1) return [opt];
  if (q.max && base.length >= q.max) return cur;
  return [...base, opt];
}

// old drafts in localStorage can have options that don't exist anymore
export function sanitizeAnswers(saved) {
  if (!saved || typeof saved !== "object" || Array.isArray(saved)) return {};
  const out = {};
  for (const q of allQuestions) {
    const v = saved[q.id];
    if (v === undefined) continue;
    if (q.type === "single" && q.options.includes(v)) out[q.id] = v;
    else if (q.type === "multi" && Array.isArray(v)) {
      const ok = [...new Set(v.filter((x) => q.options.includes(x)))].slice(0, q.max || undefined);
      if (ok.length) out[q.id] = ok;
    } else if (q.type === "scale" && Number.isInteger(v) && v >= 1 && v <= 5) out[q.id] = v;
    else if (q.type === "text" && typeof v === "string") out[q.id] = v.slice(0, q.maxLength || 120);
  }
  return out;
}
