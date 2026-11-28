// rough scoring for the live preview only, the real plan comes from the AI
// option names have to match shared/questions.js

export const FIELDS = {
  web: "Web Dev",
  mobile: "Mobile Apps",
  ai: "AI / ML",
  data: "Data Science",
  dataeng: "Data Engineering",
  sec: "Cyber Security",
  cloud: "DevOps / Cloud",
  net: "Networking / IT",
  ux: "UI / UX",
  game: "Game / AR-VR",
  embedded: "Embedded / IoT",
  blockchain: "Blockchain",
  qa: "QA / Testing",
  erp: "ERP / Business",
  product: "Product / PM",
  research: "Research",
  systems: "Systems Programming",
};

const COURSE = {
  "Programming / OOP": { web: 1, mobile: 1, game: 1 },
  "Data Structures & Algorithms": { ai: 1, web: 1, systems: 1 },
  "Discrete Math / Theory of Automata": { research: 2, systems: 1 },
  "Digital Logic / COAL": { embedded: 3, systems: 1 },
  "Operating Systems": { systems: 2, cloud: 1, sec: 1 },
  "Computer Networks": { net: 3, cloud: 1, sec: 1 },
  Databases: { dataeng: 2, data: 1, web: 1 },
  "Software Engineering": { product: 2, qa: 1, web: 1 },
  "Web Development": { web: 3 },
  "Mobile Development": { mobile: 3 },
  "AI / Machine Learning": { ai: 3 },
  "Math & Statistics": { ai: 1, data: 2, research: 1 },
  "HCI / UI Design": { ux: 3 },
  "Information Security": { sec: 3 },
  "Computer Graphics": { game: 3 },
  "Compiler Construction": { systems: 3, research: 1 },
  "Cloud / Parallel & Distributed Computing": { cloud: 3, dataeng: 1 },
  "Data Mining / Big Data": { dataeng: 2, data: 2 },
};

const SINGLE = {
  groupRole: {
    "Leading and coordinating": { product: 2 },
    "Backend / logic coding": { web: 2 },
    "UI and design": { ux: 2, web: 1 },
    "Setup, deployment and servers": { cloud: 2, net: 1 },
    "Docs and presentation": { product: 1, research: 0.5 },
    "Testing and finding bugs": { qa: 2, sec: 0.5 },
  },
  fypDomain: {
    "Web App": { web: 2 },
    "Mobile App": { mobile: 2 },
    "AI / ML": { ai: 2 },
    "Data Analysis": { data: 2 },
    Security: { sec: 2 },
    "Game / AR-VR": { game: 3 },
    "IoT / Robotics": { embedded: 3 },
    "Cloud / DevOps": { cloud: 2 },
    Blockchain: { blockchain: 3 },
    "Business software / ERP": { erp: 2, web: 1 },
  },
  targetDegree: {
    "Computer Science": { web: 1, ai: 1 },
    "Software Engineering": { web: 1, product: 1, qa: 1 },
    "Artificial Intelligence": { ai: 2 },
    "Data Science": { data: 2, dataeng: 1 },
    "Cyber Security": { sec: 2 },
    "Information Technology": { net: 1, cloud: 1 },
    "Computer Engineering": { embedded: 2, systems: 1 },
  },
  currentWork: {
    "Software development": { web: 1 },
    "QA / testing": { qa: 2 },
    "IT support / networking": { net: 2, cloud: 1 },
    "Data / analytics": { data: 2 },
    Design: { ux: 2 },
    Teaching: { research: 2 },
  },
};

const MULTI = {
  likedCourses: COURSE,
  buildPreference: {
    "Designing screens people use": { ux: 4, web: 1 },
    "Building websites and app logic": { web: 4 },
    "Making mobile apps": { mobile: 4 },
    "Teaching machines to predict": { ai: 4 },
    "Finding stories in data": { data: 4 },
    "Building data pipelines": { dataeng: 4 },
    "Hacking systems to secure them": { sec: 4 },
    "Running servers, networks and cloud": { cloud: 3, net: 3 },
    "Making games or 3D / AR-VR worlds": { game: 4 },
    "Programming hardware, robots or IoT": { embedded: 4 },
    "Building with blockchain / Web3": { blockchain: 4 },
    "Breaking software to find bugs": { qa: 4 },
    "Solving business problems with software": { erp: 3, product: 1 },
    "Leading people and products": { product: 4 },
    "Researching or teaching": { research: 4 },
    "Writing and explaining tech": { research: 1, product: 1 },
  },
  currentSkills: {
    "HTML/CSS": { web: 1 }, JavaScript: { web: 1 }, React: { web: 1 }, "Node.js": { web: 1 },
    "PHP / Laravel": { web: 1 }, "WordPress / Shopify": { web: 1 },
    Python: { ai: 1, data: 1 }, Java: { mobile: 0.5, web: 0.5 }, "C / C++": { systems: 1, game: 0.5, embedded: 0.5 },
    "C# / .NET": { erp: 1, game: 0.5 }, "Flutter / Kotlin / Swift": { mobile: 2 },
    SQL: { data: 1, dataeng: 1 }, MongoDB: { web: 1 }, Figma: { ux: 2 }, Git: { web: 0.5 },
    Linux: { cloud: 1, sec: 1, net: 0.5 }, Docker: { cloud: 2 }, "Cloud (AWS / Azure)": { cloud: 2 },
    "Networking (CCNA)": { net: 3 }, "Excel / Power BI": { data: 2, erp: 1 },
    "TensorFlow / PyTorch": { ai: 2 }, Unity: { game: 2 }, "Arduino / Raspberry Pi": { embedded: 2 },
  },
  activities: {
    "Competitive programming": { systems: 1, ai: 0.5 },
    "CTF / security challenges": { sec: 2 },
    Freelancing: { web: 1 },
    "Open source": { systems: 0.5, web: 0.5 },
  },
  freeTime: {
    Gaming: { game: 2 }, "Drawing / design": { ux: 2 }, "Puzzles / chess": { ai: 1, sec: 1 },
    "Fixing gadgets / PCs": { embedded: 1, net: 1 }, "Building side projects": { web: 1 },
    "Reading / writing": { research: 1 }, "Making content": { ux: 1, product: 1 },
    "Crypto / trading": { blockchain: 2, data: 0.5 }, "Helping friends study": { research: 1 },
  },
  interFavSubjects: {
    Mathematics: { ai: 1, data: 1 }, Physics: { embedded: 1, game: 1 }, "Computer Science": { web: 1 },
    English: { product: 1 }, "Accounting / Economics": { erp: 1, data: 1 },
  },
  priorities: {
    "Remote work": { web: 0.5 }, "My own startup": { product: 1 }, "Research / higher studies": { research: 1, ai: 0.5 },
  },
};

function add(scores, map, weight = 1) {
  if (!map) return;
  for (const [k, v] of Object.entries(map)) scores[k] = (scores[k] || 0) + v * weight;
}

export function computeCompass(answers) {
  const scores = {};
  let signals = 0;

  for (const [id, map] of Object.entries(SINGLE)) {
    if (answers[id]) { add(scores, map[answers[id]]); signals++; }
  }
  for (const [id, map] of Object.entries(MULTI)) {
    const list = answers[id];
    if (Array.isArray(list) && list.length) { list.forEach((v) => add(scores, map[v])); signals++; }
  }
  if (Array.isArray(answers.dislikedCourses)) answers.dislikedCourses.forEach((c) => add(scores, COURSE[c], -1.2));
  if (answers.mathComfort) {
    const d = answers.mathComfort - 3;
    add(scores, { ai: d * 1.5, data: d, research: d * 0.5 });
    signals++;
  }

  const ranked = Object.entries(scores)
    .filter(([, v]) => v > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);
  const top = ranked[0]?.[1] || 1;

  return {
    ready: signals >= 2 && ranked.length > 0,
    items: ranked.map(([key, v]) => ({ key, label: FIELDS[key], pct: Math.round((v / top) * 100) })),
  };
}
