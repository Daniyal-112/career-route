// We give the AI our own market notes so it can't make up salaries or stats.
// Only demand level + roles for now. Add numbers only after checking Rozee.pk, LinkedIn, P@SHA etc.
// Needs a refresh every few months.

export const marketData = {
  lastUpdated: "2026-11",
  fields: {
    "Full Stack / Web Development": {
      demand: "High",
      pakistan: "Most openings in software houses; MERN and Laravel are common.",
      remoteAbroad: "Strong on freelancing platforms and remote jobs.",
      roles: ["Frontend Developer", "Backend Developer", "MERN Developer"],
    },
    "Mobile App Development": {
      demand: "Medium",
      pakistan: "Growing demand for Flutter and React Native.",
      remoteAbroad: "Good freelancing demand.",
      roles: ["Flutter Developer", "Android Developer", "iOS Developer"],
    },
    "AI / Machine Learning": {
      demand: "High",
      pakistan: "Fewer openings but growing fast; strong Math and Python are essential.",
      remoteAbroad: "High demand abroad and remote; an MS adds a lot of value.",
      roles: ["ML Engineer", "AI Engineer", "LLM / GenAI Developer"],
    },
    "Data Science / Analytics": {
      demand: "Medium",
      pakistan: "Data Analyst roles in banks, telecom and e-commerce.",
      remoteAbroad: "Remote analyst roles available.",
      roles: ["Data Analyst", "Data Scientist", "BI Developer"],
    },
    "Cyber Security": {
      demand: "Medium",
      pakistan: "Demand in banks and the government sector; certifications matter.",
      remoteAbroad: "High demand abroad.",
      roles: ["SOC Analyst", "Penetration Tester", "Security Engineer"],
    },
    "DevOps / Cloud": {
      demand: "High",
      pakistan: "Most hiring is mid-level; freshers usually start in dev or sysadmin roles first.",
      remoteAbroad: "Strong remote demand.",
      roles: ["DevOps Engineer", "Cloud Engineer", "SRE"],
    },
    "UI/UX Design": {
      demand: "Medium",
      pakistan: "Software houses and startups; the portfolio matters most.",
      remoteAbroad: "Good freelancing demand.",
      roles: ["UI Designer", "UX Designer", "Product Designer"],
    },
    "Game Development": {
      demand: "Low",
      pakistan: "A few Unity studios hire; the field is small.",
      remoteAbroad: "Indie and remote opportunities.",
      roles: ["Unity Developer", "Game Designer"],
    },
    "QA / Software Testing": {
      demand: "Medium",
      pakistan: "QA roles in most software houses; automation is in higher demand.",
      remoteAbroad: "Remote demand for automation QA.",
      roles: ["QA Engineer", "SQA Automation Engineer"],
    },
    "Product / Project Management": {
      demand: "Medium",
      pakistan: "Usually after a few years of experience.",
      remoteAbroad: "Good demand with experience.",
      roles: ["Associate Product Manager", "Project Coordinator", "Scrum Master"],
    },
    "Business Analyst": {
      demand: "Medium",
      pakistan: "Software houses and banks.",
      remoteAbroad: "Remote roles available.",
      roles: ["Business Analyst", "Requirements Engineer"],
    },
    "Embedded / IoT": {
      demand: "Low",
      pakistan: "Limited companies; requires interest in hardware.",
      remoteAbroad: "Better scope abroad.",
      roles: ["Embedded Engineer", "IoT Developer"],
    },
    "Research / Academia": {
      demand: "Medium",
      pakistan: "University roles after MS / PhD.",
      remoteAbroad: "Funded MS / PhD scholarships abroad.",
      roles: ["Research Assistant", "Lecturer"],
    },

    // less common fields, so the AI doesn't keep suggesting only web / AI / design
    "Data Engineering": {
      demand: "Medium",
      pakistan: "Growing in fintech, telecom, e-commerce and data-heavy software houses; strong SQL and Python expected.",
      remoteAbroad: "Strong remote demand, especially for cloud data tools.",
      roles: ["Data Engineer", "ETL Developer", "Analytics Engineer"],
    },
    "Networking / System Administration": {
      demand: "Medium",
      pakistan: "Steady demand in ISPs, telecom, banks and large organisations; certifications like CCNA help a lot.",
      remoteAbroad: "Good demand in the Gulf and abroad; some remote infrastructure roles.",
      roles: ["Network Engineer", "System Administrator", "NOC Engineer"],
    },
    "Database Administration": {
      demand: "Medium",
      pakistan: "Banks, telecom and large enterprises; Oracle and SQL Server skills are common asks.",
      remoteAbroad: "Remote roles exist, often combined with cloud database skills.",
      roles: ["Database Administrator", "SQL Developer"],
    },
    "ERP / SAP / CRM Consulting": {
      demand: "Medium",
      pakistan: "Consulting firms and large companies hire for SAP, Odoo, Microsoft Dynamics and Salesforce.",
      remoteAbroad: "Good Gulf and remote demand once certified.",
      roles: ["ERP Consultant", "SAP Consultant", "Salesforce Developer", "Odoo Developer"],
    },
    "E-commerce / CMS Development": {
      demand: "Medium",
      pakistan: "Agencies building WordPress and Shopify stores for local and foreign clients.",
      remoteAbroad: "One of the most common freelancing paths from Pakistan.",
      roles: ["WordPress Developer", "Shopify Developer"],
    },
    "Enterprise / Desktop Software (.NET, Java)": {
      demand: "Medium",
      pakistan: "Many software houses, banks and government projects maintain .NET and Java systems.",
      remoteAbroad: "Steady remote and abroad demand for experienced developers.",
      roles: [".NET Developer", "Java Developer", "Software Engineer"],
    },
    "Blockchain / Web3": {
      demand: "Low",
      pakistan: "Few local companies; mostly startups and freelance work.",
      remoteAbroad: "Remote demand exists but goes up and down with the crypto market.",
      roles: ["Blockchain Developer", "Smart Contract Developer"],
    },
    "AR / VR & 3D Development": {
      demand: "Low",
      pakistan: "Very small local market; a few Unity studios and agencies.",
      remoteAbroad: "Niche remote and freelance work.",
      roles: ["Unity Developer", "AR/VR Developer", "3D Developer"],
    },
    "Robotics & Automation": {
      demand: "Low",
      pakistan: "Limited; mostly research labs, defence-related work and a few industries.",
      remoteAbroad: "Better scope abroad, often after an MS.",
      roles: ["Robotics Engineer", "Automation Engineer"],
    },
    "Systems Programming (OS, compilers, low-level)": {
      demand: "Low",
      pakistan: "Very few local roles.",
      remoteAbroad: "Valued abroad (big tech, chips, infrastructure); usually needs strong C/C++ and often an MS.",
      roles: ["Systems Engineer", "C++ Developer", "Compiler Engineer"],
    },
    "IT Support / Help Desk": {
      demand: "Medium",
      pakistan: "Common entry-level path in most organisations; growth is limited without upskilling into networking or cloud.",
      remoteAbroad: "Some remote support roles; Gulf demand.",
      roles: ["IT Support Engineer", "Help Desk Technician"],
    },
    "Technical Writing / Developer Relations": {
      demand: "Low",
      pakistan: "Few dedicated local roles.",
      remoteAbroad: "Remote and freelance writing work exists for strong English writers.",
      roles: ["Technical Writer", "Developer Advocate"],
    },
    "Cloud Security": {
      demand: "Medium",
      pakistan: "Emerging; banks and large firms moving to cloud need it.",
      remoteAbroad: "High demand abroad; usually after some security or cloud experience.",
      roles: ["Cloud Security Engineer", "Security Analyst"],
    },
    "Bioinformatics / Computational Science": {
      demand: "Low",
      pakistan: "Mostly university research groups.",
      remoteAbroad: "Funded research and industry roles abroad, usually after an MS.",
      roles: ["Bioinformatics Analyst", "Research Software Engineer"],
    },
  },
};
