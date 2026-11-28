// The AI used to invent course names, so resources come from this list instead.
// Career title is matched against `keys`, first match wins, so keep specific areas above generic ones.

export const RESOURCE_AREAS = [
  {
    keys: ["qa", "software test", "test automation", "test engineer", "quality assurance"],
    resources: [
      { name: "Ministry of Testing", type: "Course" },
      { name: "Playwright official docs", type: "Docs" },
      { name: "ISTQB Foundation Level", type: "Certification" },
    ],
  },
  {
    keys: ["bioinformatic", "computational"],
    resources: [
      { name: "Rosalind", type: "Practice" },
      { name: "Biopython tutorial", type: "Docs" },
    ],
  },
  {
    keys: ["cloud security"],
    resources: [
      { name: "AWS Skill Builder (Security learning plan)", type: "Course" },
      { name: "TryHackMe", type: "Practice" },
      { name: "CompTIA Security+", type: "Certification" },
    ],
  },
  {
    keys: ["security", "penetration", "pentest", "soc ", "soc analyst", "forensic", "cyber", "ethical hack"],
    resources: [
      { name: "TryHackMe", type: "Practice" },
      { name: "Hack The Box Academy", type: "Practice" },
      { name: "OverTheWire: Bandit", type: "Practice" },
      { name: "Professor Messer's Security+ videos", type: "Video" },
      { name: "CompTIA Security+", type: "Certification" },
    ],
  },
  {
    keys: ["devops", "sre", "site reliability", "platform engineer"],
    resources: [
      { name: "roadmap.sh DevOps roadmap", type: "Docs" },
      { name: "KodeKloud", type: "Course" },
      { name: "Docker and Kubernetes official docs", type: "Docs" },
      { name: "AWS Certified Cloud Practitioner", type: "Certification" },
    ],
  },
  {
    keys: ["cloud"],
    resources: [
      { name: "AWS Skill Builder", type: "Course" },
      { name: "Microsoft Learn (Azure Fundamentals)", type: "Course" },
      { name: "Google Cloud Skills Boost", type: "Practice" },
      { name: "AWS Certified Cloud Practitioner", type: "Certification" },
    ],
  },
  {
    keys: ["network", "noc", "system admin", "sysadmin", "infrastructure"],
    resources: [
      { name: "Cisco Networking Academy", type: "Course" },
      { name: "Jeremy's IT Lab (free CCNA course on YouTube)", type: "Video" },
      { name: "Linux Journey", type: "Docs" },
      { name: "Cisco CCNA", type: "Certification" },
    ],
  },
  {
    keys: ["it support", "help desk", "helpdesk", "technician"],
    resources: [
      { name: "Google IT Support Professional Certificate (Coursera)", type: "Course" },
      { name: "Professor Messer's A+ videos", type: "Video" },
      { name: "CompTIA A+", type: "Certification" },
    ],
  },
  {
    keys: ["data engineer", "etl", "analytics engineer", "big data", "pipeline"],
    resources: [
      { name: "DataTalksClub Data Engineering Zoomcamp", type: "Course" },
      { name: "SQLBolt", type: "Practice" },
      { name: "dbt Learn", type: "Course" },
      { name: "Designing Data-Intensive Applications (Kleppmann)", type: "Book" },
    ],
  },
  {
    keys: ["database", "dba", "sql developer"],
    resources: [
      { name: "SQLBolt", type: "Practice" },
      { name: "Microsoft Learn (SQL Server)", type: "Docs" },
      { name: "PostgreSQL official tutorial", type: "Docs" },
    ],
  },
  {
    keys: ["machine learning", "ml ", "ml engineer", " ai", "ai ", "artificial intelligence", "deep learning", "llm", "genai", "nlp", "computer vision"],
    resources: [
      { name: "Machine Learning Specialization by Andrew Ng (Coursera)", type: "Course" },
      { name: "fast.ai Practical Deep Learning", type: "Course" },
      { name: "Kaggle Learn", type: "Practice" },
      { name: "Hands-On Machine Learning (Geron)", type: "Book" },
    ],
  },
  {
    keys: ["business analyst", "requirements"],
    resources: [
      { name: "IIBA ECBA", type: "Certification" },
      { name: "Microsoft Learn (Power BI)", type: "Course" },
      { name: "Google Project Management Certificate (Coursera)", type: "Course" },
    ],
  },
  {
    keys: ["data scien", "data analy", "analyst", "business intelligence", "bi developer", "power bi"],
    resources: [
      { name: "Google Data Analytics Certificate (Coursera)", type: "Course" },
      { name: "Kaggle Learn", type: "Practice" },
      { name: "SQLBolt", type: "Practice" },
      { name: "Microsoft Learn (Power BI)", type: "Course" },
    ],
  },
  {
    keys: ["sap"],
    resources: [
      { name: "SAP Learning (learning.sap.com)", type: "Course" },
      { name: "SAP Certified Associate", type: "Certification" },
    ],
  },
  {
    keys: ["salesforce", "crm"],
    resources: [
      { name: "Salesforce Trailhead", type: "Practice" },
      { name: "Salesforce Certified Administrator", type: "Certification" },
    ],
  },
  {
    keys: ["erp", "odoo", "dynamics"],
    resources: [
      { name: "Odoo eLearning", type: "Course" },
      { name: "Microsoft Learn (Dynamics 365)", type: "Course" },
      { name: "SAP Learning (learning.sap.com)", type: "Course" },
    ],
  },
  {
    keys: ["wordpress", "shopify", "e-commerce", "ecommerce", "cms"],
    resources: [
      { name: "Learn WordPress (learn.wordpress.org)", type: "Course" },
      { name: "Shopify Dev Docs", type: "Docs" },
      { name: "DigiSkills.pk", type: "Course" },
    ],
  },
  {
    keys: ["blockchain", "web3", "smart contract", "solidity"],
    resources: [
      { name: "CryptoZombies", type: "Practice" },
      { name: "ethereum.org developer docs", type: "Docs" },
      { name: "Solidity official docs", type: "Docs" },
    ],
  },
  {
    keys: ["ar/vr", "ar / vr", "vr", "augmented", "virtual reality", "3d"],
    resources: [
      { name: "Unity Learn", type: "Course" },
      { name: "Unity XR documentation", type: "Docs" },
      { name: "Blender official tutorials", type: "Video" },
    ],
  },
  {
    keys: ["game", "unity", "unreal", "godot"],
    resources: [
      { name: "Unity Learn", type: "Course" },
      { name: "Godot official docs", type: "Docs" },
      { name: "CS50's Introduction to Game Development", type: "Course" },
    ],
  },
  {
    keys: ["robot", "ros "],
    resources: [
      { name: "ROS 2 official tutorials", type: "Docs" },
      { name: "Modern Robotics (Coursera, Northwestern)", type: "Course" },
      { name: "Arduino official docs", type: "Docs" },
    ],
  },
  {
    keys: ["embedded", "iot", "firmware", "hardware"],
    resources: [
      { name: "Arduino official docs", type: "Docs" },
      { name: "Embedded Systems - Shape the World (edX, UT Austin)", type: "Course" },
      { name: "Nand2Tetris", type: "Course" },
    ],
  },
  {
    keys: ["systems", "compiler", "kernel", "low-level", "c++"],
    resources: [
      { name: "Operating Systems: Three Easy Pieces (OSTEP)", type: "Book" },
      { name: "Crafting Interpreters", type: "Book" },
      { name: "Nand2Tetris", type: "Course" },
      { name: "Beej's Guides", type: "Docs" },
    ],
  },
  {
    keys: ["mobile", "android", "ios", "flutter", "react native"],
    resources: [
      { name: "Android Basics with Compose (developer.android.com)", type: "Course" },
      { name: "Flutter official docs and codelabs", type: "Docs" },
      { name: "CS50's Mobile App Development with React Native", type: "Course" },
    ],
  },
  {
    keys: [" ui", "ui/", "ux", "product designer", "designer"],
    resources: [
      { name: "Google UX Design Certificate (Coursera)", type: "Course" },
      { name: "Figma Learn", type: "Docs" },
      { name: "Laws of UX", type: "Docs" },
    ],
  },
  {
    keys: ["product manager", "project", "scrum", "product owner", "associate product"],
    resources: [
      { name: "Google Project Management Certificate (Coursera)", type: "Course" },
      { name: "Scrum Guide (scrum.org)", type: "Docs" },
      { name: "Professional Scrum Master I (PSM I)", type: "Certification" },
    ],
  },
  {
    keys: [".net", "c#", "java developer", "enterprise", "desktop"],
    resources: [
      { name: "Microsoft Learn (.NET)", type: "Course" },
      { name: "dev.java (Oracle's Java tutorials)", type: "Docs" },
      { name: "roadmap.sh Backend roadmap", type: "Docs" },
    ],
  },
  {
    keys: ["technical writ", "developer advocate", "devrel", "documentation"],
    resources: [
      { name: "Google Technical Writing courses", type: "Course" },
      { name: "Write the Docs", type: "Docs" },
    ],
  },
  {
    keys: ["research", "lecturer", "academ", "teacher"],
    resources: [
      { name: "MIT OpenCourseWare", type: "Course" },
      { name: "The Missing Semester (MIT)", type: "Course" },
      { name: "Google Scholar", type: "Docs" },
    ],
  },
  {
    keys: ["frontend", "front-end", "backend", "back-end", "full stack", "full-stack", "web", "mern", "laravel", "node", "react", "software engineer", "developer"],
    resources: [
      { name: "The Odin Project", type: "Course" },
      { name: "freeCodeCamp", type: "Course" },
      { name: "MDN Web Docs", type: "Docs" },
      { name: "roadmap.sh", type: "Docs" },
    ],
  },
];

const FALLBACK = [
  { name: "CS50x (Harvard)", type: "Course" },
  { name: "roadmap.sh", type: "Docs" },
  { name: "freeCodeCamp", type: "Course" },
];

export function resourcesFor(title) {
  const t = ` ${String(title || "").toLowerCase()} `;
  const area = RESOURCE_AREAS.find((a) => a.keys.some((k) => t.includes(k)));
  return (area ? area.resources : FALLBACK).slice(0, 4);
}
