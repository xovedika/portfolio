export const contact = {
  name: "Vedika Dixit",
  tagline: "B.Tech CSE · Full Stack · 500+ DSA",
  location: "Bhopal, Madhya Pradesh",
  phone: "+91 8957597844",
  email: "vedikadixit13@gmail.com",
  linkedin: "https://www.linkedin.com/in/vedikadixit09/",
  github: "https://github.com/xovedika",
};

export type ShowItem = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  rating: string;
  year: string;
  gradient: string;
  link?: string;
};

export const profiles = [
  { id: "dev", label: "Developer", emoji: "💻", color: "#e50914" },
  { id: "dsa", label: "DSA Grinder", emoji: "⚡", color: "#46d369" },
  { id: "lead", label: "Leader", emoji: "🎯", color: "#564d4d" },
];

export const hero = {
  title: "The Vedika Chronicles",
  description:
    "Computer Science engineer crafting Java backends, React frontends, and 500+ algorithmic solutions. From Bhopal to the multiverse of code — binge-worthy projects inside.",
  match: "98% Match",
  year: "2026",
  rating: "U/A 13+",
  seasons: "4 Seasons",
};

export const projects: ShowItem[] = [
  {
    id: "leave",
    title: "Leave Management",
    subtitle: "Enterprise Drama",
    description: "Java + SQL + JDBC system for employee records, leave requests, and approvals.",
    tags: ["Java", "SQL", "JDBC"],
    rating: "TV-MA",
    year: "2024",
    gradient: "linear-gradient(135deg, #1a1a2e, #16213e)",
    link: "https://github.com/xovedika/employee-leave-management",
  },
  {
    id: "food",
    title: "Food Delivery",
    subtitle: "Hungry for Code",
    description: "Restaurant listings, ordering, and order tracking with full database backend.",
    tags: ["Java", "SQL", "JDBC"],
    rating: "U/A",
    year: "2024",
    gradient: "linear-gradient(135deg, #2d1b0e, #8b4513)",
    link: "https://github.com/xovedika/food-delivery",
  },
  {
    id: "portfolio",
    title: "Portfolio Universe",
    subtitle: "Meta Series",
    description: "Multiverse & Netflix-style portfolios — this repo.",
    tags: ["React", "Vite"],
    rating: "G",
    year: "2026",
    gradient: "linear-gradient(135deg, #0f0c29, #302b63)",
    link: "https://github.com/xovedika/portfolio",
  },
];

export const skills: ShowItem[] = [
  {
    id: "lang",
    title: "Languages",
    subtitle: "Core Stack",
    description: "Java, Python, C++, JavaScript, SQL",
    tags: ["Java", "Python", "JS"],
    rating: "★★★★★",
    year: "Active",
    gradient: "linear-gradient(135deg, #141e30, #243b55)",
  },
  {
    id: "web",
    title: "Web Dev",
    subtitle: "Full Stack",
    description: "React, Node, Express, MongoDB, HTML, CSS",
    tags: ["React", "Node", "MongoDB"],
    rating: "★★★★☆",
    year: "Active",
    gradient: "linear-gradient(135deg, #200122, #6f0000)",
  },
  {
    id: "core",
    title: "CS Fundamentals",
    subtitle: "Deep Dive",
    description: "DBMS, OS, OOPM, Networks, Linux, DSA",
    tags: ["DSA", "DBMS", "OS"],
    rating: "★★★★★",
    year: "Active",
    gradient: "linear-gradient(135deg, #0f2027, #203a43)",
  },
  {
    id: "tools",
    title: "Tools & APIs",
    subtitle: "Production Ready",
    description: "Git, GitHub, JDBC, REST APIs, Gen AI",
    tags: ["Git", "REST", "Gen AI"],
    rating: "★★★★☆",
    year: "Active",
    gradient: "linear-gradient(135deg, #1f1c2c, #928dab)",
  },
];

export const education: ShowItem[] = [
  {
    id: "lnct",
    title: "LNCT Bhopal",
    subtitle: "B.Tech CSE",
    description: "Lakshmi Narain College of Technology · CGPA 8.48 · 2023–2027",
    tags: ["CSE", "8.48 CGPA"],
    rating: "Ongoing",
    year: "2027",
    gradient: "linear-gradient(135deg, #1e3c72, #2a5298)",
  },
  {
    id: "ipa",
    title: "Indraprastha Academy",
    subtitle: "Senior Secondary",
    description: "IPA Jhansi · 91%",
    tags: ["91%"],
    rating: "Completed",
    year: "2023",
    gradient: "linear-gradient(135deg, #373b44, #4286f4)",
  },
  {
    id: "sjv",
    title: "St. Joseph Vaz",
    subtitle: "Secondary",
    description: "Vidyaniketan Jhansi · 90.33%",
    tags: ["90.33%"],
    rating: "Completed",
    year: "2021",
    gradient: "linear-gradient(135deg, #232526, #414345)",
  },
];

export const achievements: ShowItem[] = [
  {
    id: "dsa500",
    title: "500+ DSA",
    subtitle: "Problem Marathon",
    description: "Solved 500+ DSA problems in Java across coding platforms.",
    tags: ["Java", "DSA"],
    rating: "Epic",
    year: "2025",
    gradient: "linear-gradient(135deg, #f12711, #f5af19)",
  },
  {
    id: "nptel",
    title: "NPTEL Certs",
    subtitle: "Learning Series",
    description: "Python, Machine Learning, and LLM concepts certifications.",
    tags: ["ML", "Python", "LLM"],
    rating: "Certified",
    year: "2024",
    gradient: "linear-gradient(135deg, #11998e, #38ef7d)",
  },
  {
    id: "infosys",
    title: "Infosys Springboard",
    subtitle: "Skill Boost",
    description: "DSA in Java, Problem Solving, and NoSQL database management.",
    tags: ["Infosys", "NoSQL"],
    rating: "Certified",
    year: "2024",
    gradient: "linear-gradient(135deg, #007991, #78ffd6)",
  },
  {
    id: "gssoc",
    title: "GSSoC Ambassador",
    subtitle: "Campus Hit",
    description: "Selected as Campus Ambassador for Girls Script Summer of Code.",
    tags: ["Open Source", "GSSoC"],
    rating: "Featured",
    year: "2024",
    gradient: "linear-gradient(135deg, #ee0979, #ff6a00)",
  },
];

export const activities: ShowItem[] = [
  {
    id: "ecell",
    title: "E Cell",
    subtitle: "Campus Drama",
    description: "Event management and technical initiatives at college E Cell.",
    tags: ["Leadership", "Events"],
    rating: "Active",
    year: "2025",
    gradient: "linear-gradient(135deg, #4b1248, #f0c27b)",
  },
  {
    id: "sanchar",
    title: "Sanchar Mitra",
    subtitle: "Gov Initiative",
    description: "Government digital awareness and communication outreach program.",
    tags: ["Outreach", "Gov"],
    rating: "Volunteer",
    year: "2024",
    gradient: "linear-gradient(135deg, #134e5e, #71b280)",
  },
  {
    id: "hack",
    title: "Hackathons",
    subtitle: "Thriller Nights",
    description: "Participated in hackathons and technical volunteering events.",
    tags: ["Hackathon", "Team"],
    rating: "Active",
    year: "2025",
    gradient: "linear-gradient(135deg, #000428, #004e92)",
  },
];

export const contactShows: ShowItem[] = [
  {
    id: "email",
    title: "Email",
    subtitle: "Direct Line",
    description: contact.email,
    tags: ["Contact"],
    rating: "24/7",
    year: "Now",
    gradient: "linear-gradient(135deg, #e50914, #831010)",
    link: `mailto:${contact.email}`,
  },
  {
    id: "phone",
    title: "Phone",
    subtitle: "Call Me",
    description: contact.phone,
    tags: ["Contact"],
    rating: "Live",
    year: "Now",
    gradient: "linear-gradient(135deg, #333, #111)",
    link: `tel:${contact.phone.replace(/\s/g, "")}`,
  },
  {
    id: "linkedin",
    title: "LinkedIn",
    subtitle: "Professional",
    description: "Connect for opportunities and collaborations.",
    tags: ["Network"],
    rating: "Verified",
    year: "Now",
    gradient: "linear-gradient(135deg, #0077b5, #004182)",
    link: contact.linkedin,
  },
  {
    id: "github",
    title: "GitHub",
    subtitle: "Source Code",
    description: "All repos, commits, and open-source work.",
    tags: ["@xovedika"],
    rating: "Public",
    year: "Now",
    gradient: "linear-gradient(135deg, #24292e, #0d1117)",
    link: contact.github,
  },
];
