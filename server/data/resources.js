// The AI used to invent course names, so resources come from this list instead.
// Career title is matched against `keys`, first match wins, so keep specific areas above generic ones.
// Every url here was opened and checked before adding. Please do the same for new ones.
// `youtube` is one well known channel for the area, the YouTube search link is added for every career.

const YT = (handle) => `https://www.youtube.com/@${handle}`;

export const RESOURCE_AREAS = [
  {
    keys: ["qa", "software test", "test automation", "test engineer", "quality assurance"],
    resources: [
      { name: "Ministry of Testing", type: "Course", url: "https://www.ministryoftesting.com" },
      { name: "Playwright official docs", type: "Docs", url: "https://playwright.dev/docs/intro" },
      { name: "ISTQB Foundation Level", type: "Certification", url: "https://www.istqb.org" },
    ],
  },
  {
    keys: ["bioinformatic", "computational"],
    resources: [
      { name: "Rosalind", type: "Practice", url: "https://rosalind.info" },
      { name: "Biopython tutorial", type: "Docs", url: "https://biopython.org/wiki/Documentation" },
    ],
    youtube: { name: "StatQuest", handle: "statquest" },
  },
  {
    keys: ["cloud security"],
    resources: [
      { name: "AWS Skill Builder", type: "Course", url: "https://skillbuilder.aws" },
      { name: "TryHackMe", type: "Practice", url: "https://tryhackme.com" },
      { name: "CompTIA Security+", type: "Certification", url: "https://www.comptia.org/certifications/security" },
    ],
    youtube: { name: "TechWorld with Nana", handle: "TechWorldwithNana" },
  },
  {
    keys: ["security", "penetration", "pentest", "soc ", "soc analyst", "forensic", "cyber", "ethical hack"],
    resources: [
      { name: "TryHackMe", type: "Practice", url: "https://tryhackme.com" },
      { name: "Hack The Box Academy", type: "Practice", url: "https://academy.hackthebox.com" },
      { name: "OverTheWire: Bandit", type: "Practice", url: "https://overthewire.org/wargames/bandit/" },
      { name: "CompTIA Security+", type: "Certification", url: "https://www.comptia.org/certifications/security" },
    ],
    youtube: { name: "John Hammond", handle: "_JohnHammond" },
  },
  {
    keys: ["devops", "sre", "site reliability", "platform engineer"],
    resources: [
      { name: "roadmap.sh DevOps roadmap", type: "Docs", url: "https://roadmap.sh/devops" },
      { name: "KodeKloud", type: "Course", url: "https://kodekloud.com" },
      { name: "Docker official docs", type: "Docs", url: "https://docs.docker.com/get-started/" },
      { name: "AWS Certified Cloud Practitioner", type: "Certification", url: "https://aws.amazon.com/certification/certified-cloud-practitioner/" },
    ],
    youtube: { name: "TechWorld with Nana", handle: "TechWorldwithNana" },
  },
  {
    keys: ["cloud"],
    resources: [
      { name: "AWS Skill Builder", type: "Course", url: "https://skillbuilder.aws" },
      { name: "Microsoft Azure Fundamentals", type: "Course", url: "https://learn.microsoft.com/en-us/credentials/certifications/azure-fundamentals/" },
      { name: "Google Cloud Skills Boost", type: "Practice", url: "https://www.cloudskillsboost.google" },
      { name: "AWS Certified Cloud Practitioner", type: "Certification", url: "https://aws.amazon.com/certification/certified-cloud-practitioner/" },
    ],
    youtube: { name: "Adam Marczak (Azure)", handle: "AdamMarczakYT" },
  },
  {
    keys: ["network", "noc", "system admin", "sysadmin", "infrastructure"],
    resources: [
      { name: "Cisco Networking Academy", type: "Course", url: "https://www.netacad.com" },
      { name: "Linux Journey", type: "Docs", url: "https://linuxjourney.com" },
      { name: "Cisco CCNA", type: "Certification", url: "https://www.cisco.com/site/us/en/learn/training-certifications/certifications/enterprise/ccna/index.html" },
    ],
    youtube: { name: "Jeremy's IT Lab (free CCNA course)", handle: "JeremysITLab" },
  },
  {
    keys: ["it support", "help desk", "helpdesk", "technician"],
    resources: [
      { name: "Google IT Support Certificate (Coursera)", type: "Course", url: "https://www.coursera.org/professional-certificates/google-it-support" },
      { name: "Professor Messer's A+ notes and videos", type: "Course", url: "https://www.professormesser.com" },
      { name: "CompTIA A+", type: "Certification", url: "https://www.comptia.org/certifications/a" },
    ],
    youtube: { name: "Professor Messer", handle: "professormesser" },
  },
  {
    keys: ["data engineer", "etl", "analytics engineer", "big data", "pipeline"],
    resources: [
      { name: "DataTalksClub Data Engineering Zoomcamp", type: "Course", url: "https://github.com/DataTalksClub/data-engineering-zoomcamp" },
      { name: "SQLBolt", type: "Practice", url: "https://sqlbolt.com" },
      { name: "dbt Learn", type: "Course", url: "https://learn.getdbt.com" },
      { name: "Designing Data-Intensive Applications", type: "Book", url: "https://dataintensive.net" },
    ],
    youtube: { name: "Data with Baraa", handle: "DataWithBaraa" },
  },
  {
    keys: ["database", "dba", "sql developer"],
    resources: [
      { name: "SQLBolt", type: "Practice", url: "https://sqlbolt.com" },
      { name: "PostgreSQL official tutorial", type: "Docs", url: "https://www.postgresql.org/docs/current/tutorial.html" },
      { name: "Microsoft SQL Server docs", type: "Docs", url: "https://learn.microsoft.com/en-us/sql/sql-server/" },
    ],
    youtube: { name: "Data with Baraa", handle: "DataWithBaraa" },
  },
  {
    keys: ["machine learning", "ml ", "ml engineer", " ai", "ai ", "artificial intelligence", "deep learning", "llm", "genai", "nlp", "computer vision"],
    resources: [
      { name: "Machine Learning Specialization by Andrew Ng", type: "Course", url: "https://www.coursera.org/specializations/machine-learning-introduction" },
      { name: "fast.ai Practical Deep Learning", type: "Course", url: "https://course.fast.ai" },
      { name: "Kaggle Learn", type: "Practice", url: "https://www.kaggle.com/learn" },
      { name: "Hands-On Machine Learning (code notebooks)", type: "Book", url: "https://github.com/ageron/handson-ml3" },
    ],
    youtube: { name: "Andrej Karpathy", handle: "AndrejKarpathy" },
  },
  {
    keys: ["business analyst", "requirements"],
    resources: [
      { name: "IIBA ECBA", type: "Certification", url: "https://www.iiba.org/business-analysis-certifications/ecba/" },
      { name: "Microsoft Learn: Power BI", type: "Course", url: "https://learn.microsoft.com/en-us/training/powerplatform/power-bi" },
      { name: "Google Project Management Certificate", type: "Course", url: "https://www.coursera.org/professional-certificates/google-project-management" },
    ],
    youtube: { name: "Alex The Analyst", handle: "AlexTheAnalyst" },
  },
  {
    keys: ["data scien", "data analy", "analyst", "business intelligence", "bi developer", "power bi"],
    resources: [
      { name: "Google Data Analytics Certificate", type: "Course", url: "https://www.coursera.org/professional-certificates/google-data-analytics" },
      { name: "Kaggle Learn", type: "Practice", url: "https://www.kaggle.com/learn" },
      { name: "SQLBolt", type: "Practice", url: "https://sqlbolt.com" },
      { name: "Microsoft Learn: Power BI", type: "Course", url: "https://learn.microsoft.com/en-us/training/powerplatform/power-bi" },
    ],
    youtube: { name: "Alex The Analyst", handle: "AlexTheAnalyst" },
  },
  {
    keys: ["sap"],
    resources: [
      { name: "SAP Learning", type: "Course", url: "https://learning.sap.com" },
      { name: "SAP certifications", type: "Certification", url: "https://learning.sap.com/certifications" },
    ],
  },
  {
    keys: ["salesforce", "crm"],
    resources: [
      { name: "Salesforce Trailhead", type: "Practice", url: "https://trailhead.salesforce.com" },
      { name: "Salesforce Certified Administrator", type: "Certification", url: "https://trailhead.salesforce.com/credentials/administrator" },
    ],
  },
  {
    keys: ["erp", "odoo", "dynamics"],
    resources: [
      { name: "Odoo eLearning", type: "Course", url: "https://www.odoo.com/slides" },
      { name: "Microsoft Dynamics 365 docs", type: "Docs", url: "https://learn.microsoft.com/en-us/dynamics365/" },
      { name: "SAP Learning", type: "Course", url: "https://learning.sap.com" },
    ],
  },
  {
    keys: ["wordpress", "shopify", "e-commerce", "ecommerce", "cms"],
    resources: [
      { name: "Learn WordPress", type: "Course", url: "https://learn.wordpress.org" },
      { name: "Shopify Dev Docs", type: "Docs", url: "https://shopify.dev/docs" },
      { name: "DigiSkills.pk", type: "Course", url: "https://digiskills.pk" },
    ],
    youtube: { name: "Traversy Media", handle: "TraversyMedia" },
  },
  {
    keys: ["blockchain", "web3", "smart contract", "solidity"],
    resources: [
      { name: "CryptoZombies", type: "Practice", url: "https://cryptozombies.io" },
      { name: "ethereum.org developer docs", type: "Docs", url: "https://ethereum.org/en/developers/docs/" },
      { name: "Solidity official docs", type: "Docs", url: "https://docs.soliditylang.org" },
    ],
    youtube: { name: "Dapp University", handle: "DappUniversity" },
  },
  {
    keys: ["ar/vr", "ar / vr", "vr", "augmented", "virtual reality", "3d"],
    resources: [
      { name: "Unity Learn", type: "Course", url: "https://learn.unity.com" },
      { name: "Unity XR documentation", type: "Docs", url: "https://docs.unity3d.com/Manual/XR.html" },
      { name: "Blender official tutorials", type: "Course", url: "https://www.blender.org/support/tutorials/" },
    ],
    youtube: { name: "Blender Guru", handle: "BlenderGuru" },
  },
  {
    keys: ["game", "unity", "unreal", "godot"],
    resources: [
      { name: "Unity Learn", type: "Course", url: "https://learn.unity.com" },
      { name: "Godot official docs", type: "Docs", url: "https://docs.godotengine.org" },
      { name: "CS50's Introduction to Game Development", type: "Course", url: "https://cs50.harvard.edu/games/" },
    ],
    youtube: { name: "Brackeys", handle: "Brackeys" },
  },
  {
    keys: ["robot", "ros "],
    resources: [
      { name: "ROS 2 official tutorials", type: "Docs", url: "https://docs.ros.org/en/rolling/Tutorials.html" },
      { name: "Modern Robotics (Northwestern)", type: "Course", url: "https://www.coursera.org/specializations/modernrobotics" },
      { name: "Arduino official docs", type: "Docs", url: "https://docs.arduino.cc" },
    ],
    youtube: { name: "Articulated Robotics", handle: "ArticulatedRobotics" },
  },
  {
    keys: ["embedded", "iot", "firmware", "hardware"],
    resources: [
      { name: "Arduino official docs", type: "Docs", url: "https://docs.arduino.cc" },
      { name: "Embedded systems courses (edX)", type: "Course", url: "https://www.edx.org/learn/embedded-systems" },
      { name: "Nand2Tetris", type: "Course", url: "https://www.nand2tetris.org" },
    ],
    youtube: { name: "Paul McWhorter", handle: "PaulMcWhorter" },
  },
  {
    keys: ["systems", "compiler", "kernel", "low-level", "c++"],
    resources: [
      { name: "Operating Systems: Three Easy Pieces", type: "Book", url: "https://pages.cs.wisc.edu/~remzi/OSTEP/" },
      { name: "Crafting Interpreters", type: "Book", url: "https://craftinginterpreters.com" },
      { name: "Nand2Tetris", type: "Course", url: "https://www.nand2tetris.org" },
      { name: "Beej's Guides", type: "Docs", url: "https://beej.us/guide/" },
    ],
    youtube: { name: "ByteByteGo", handle: "ByteByteGo" },
  },
  {
    keys: ["mobile", "android", "ios", "flutter", "react native"],
    resources: [
      { name: "Android Basics with Compose", type: "Course", url: "https://developer.android.com/courses/android-basics-compose/course" },
      { name: "Flutter official docs", type: "Docs", url: "https://docs.flutter.dev" },
      { name: "CS50's Mobile App Development", type: "Course", url: "https://cs50.harvard.edu/mobile/" },
    ],
    youtube: { name: "Philipp Lackner", handle: "PhilippLackner" },
  },
  {
    keys: [" ui", "ui/", "ux", "product designer", "designer"],
    resources: [
      { name: "Google UX Design Certificate", type: "Course", url: "https://www.coursera.org/professional-certificates/google-ux-design" },
      { name: "Figma Help Center", type: "Docs", url: "https://help.figma.com" },
      { name: "Laws of UX", type: "Docs", url: "https://lawsofux.com" },
    ],
    youtube: { name: "DesignCourse", handle: "DesignCourse" },
  },
  {
    keys: ["product manager", "project", "scrum", "product owner", "associate product"],
    resources: [
      { name: "Google Project Management Certificate", type: "Course", url: "https://www.coursera.org/professional-certificates/google-project-management" },
      { name: "The Scrum Guide", type: "Docs", url: "https://scrumguides.org" },
      { name: "Professional Scrum Master I (PSM I)", type: "Certification", url: "https://www.scrum.org/assessments/professional-scrum-master-i-certification" },
    ],
  },
  {
    keys: [".net", "c#", "java developer", "enterprise", "desktop"],
    resources: [
      { name: "Microsoft Learn: .NET", type: "Course", url: "https://dotnet.microsoft.com/en-us/learn" },
      { name: "dev.java (Oracle's Java tutorials)", type: "Docs", url: "https://dev.java/learn/" },
      { name: "roadmap.sh Backend roadmap", type: "Docs", url: "https://roadmap.sh/backend" },
    ],
    youtube: { name: "freeCodeCamp", handle: "freecodecamp" },
  },
  {
    keys: ["technical writ", "developer advocate", "devrel", "documentation"],
    resources: [
      { name: "Google Technical Writing courses", type: "Course", url: "https://developers.google.com/tech-writing" },
      { name: "Write the Docs", type: "Docs", url: "https://www.writethedocs.org" },
    ],
  },
  {
    keys: ["research", "lecturer", "academ", "teacher"],
    resources: [
      { name: "MIT OpenCourseWare", type: "Course", url: "https://ocw.mit.edu" },
      { name: "The Missing Semester (MIT)", type: "Course", url: "https://missing.csail.mit.edu" },
      { name: "Google Scholar", type: "Docs", url: "https://scholar.google.com" },
    ],
    youtube: { name: "3Blue1Brown", handle: "3blue1brown" },
  },
  {
    keys: ["frontend", "front-end", "backend", "back-end", "full stack", "full-stack", "web", "mern", "laravel", "node", "react", "software engineer", "developer"],
    resources: [
      { name: "The Odin Project", type: "Course", url: "https://www.theodinproject.com" },
      { name: "freeCodeCamp", type: "Course", url: "https://www.freecodecamp.org/learn" },
      { name: "MDN Web Docs", type: "Docs", url: "https://developer.mozilla.org/en-US/docs/Learn" },
      { name: "roadmap.sh", type: "Docs", url: "https://roadmap.sh" },
    ],
    youtube: { name: "Traversy Media", handle: "TraversyMedia" },
  },
];

const FALLBACK = {
  resources: [
    { name: "CS50x (Harvard)", type: "Course", url: "https://cs50.harvard.edu/x/" },
    { name: "roadmap.sh", type: "Docs", url: "https://roadmap.sh" },
    { name: "freeCodeCamp", type: "Course", url: "https://www.freecodecamp.org/learn" },
  ],
  youtube: { name: "freeCodeCamp", handle: "freecodecamp" },
};

const youtubeSearch = (title) =>
  "https://www.youtube.com/results?search_query=" + encodeURIComponent(`${title} roadmap full course`);

// up to 3 sites, then the area's channel, then a YouTube search for this exact career
export function resourcesFor(title) {
  const clean = String(title || "").trim().slice(0, 80);
  const t = ` ${clean.toLowerCase()} `;
  const area = RESOURCE_AREAS.find((a) => a.keys.some((k) => t.includes(k))) || FALLBACK;
  const list = area.resources.slice(0, 3);
  if (area.youtube) list.push({ name: area.youtube.name, type: "YouTube", url: YT(area.youtube.handle) });
  if (clean) list.push({ name: `"${clean}" full courses`, type: "YouTube search", url: youtubeSearch(clean) });
  return list;
}
