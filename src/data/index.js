// ============================================================
// src/data/index.js  –  Portfolio Content (Keerthiga Sri S)
// ============================================================

export const personalInfo = {
  name: "KEERTHIGA SRI S",
  initials: "KS.",
  role: "Full-Stack Web Developer",
  subRoles: ["Python & Data Analytics", "MCA Student"],
  tagline: "Crafting intelligent full-stack web applications, data analytics solutions, and user-centric software systems.",
  summary:
    "MCA student at Periyar University with a strong foundation in full-stack web development, Python, MySQL, Flask, and data analytics. Experienced in developing web applications, database management, and building academic projects. Skilled in problem-solving, analytical thinking, and developing user-friendly applications with an eagerness to apply technical knowledge to real-world challenges.",
  availability: "Available for Opportunities",
  location: "Thanjavur, Tamil Nadu, India",
  phone: "+91 9943116178",
  email: "keerthigasri2805@gmail.com",
  linkedin: "https://www.linkedin.com/in/keerthiga-sri-s-843105298",
  github: "https://github.com/keerthi-s2005",
  resumeUrl: "/Keerthiga_Resume.pdf",
  stats: {
    projects: 3,
    internships: 2,
    certifications: 2,
    cgpa: "80.05%",
  },
  snapshot: [
    { label: "Current Status", value: "MCA Student (2025–2027)" },
    { label: "University", value: "Periyar University" },
    { label: "Specialization", value: "Full-Stack Web & Python" },
    { label: "Undergraduate", value: "B.Sc. CS — 80.05%" },
    { label: "College", value: "Kunthavai Naachiyaar Govt Arts College" },
    { label: "Location", value: "Thanjavur, Tamil Nadu, India" },
  ],
  areasOfInterest: [
    "Full-Stack Web Development",
    "Data Analytics",
    "Artificial Intelligence",
    "Web Application Development",
    "Database Architecture",
  ],
};

export const education = [
  {
    id: "edu-1",
    degree: "Master of Computer Applications (MCA)",
    institution: "Periyar University",
    years: "2025 – 2027",
    status: "Currently Pursuing",
    score: null,
    focus: [
      "Advanced Web Architecture",
      "Relational Databases & MySQL",
      "Software Engineering",
      "Python & Data Systems",
    ],
    color: "#7C3AED",
  },
  {
    id: "edu-2",
    degree: "B.Sc. Computer Science",
    institution: "Kunthavai Naachiyaar Government Arts and Science College for Women, Thanjavur",
    years: "2022 – 2025",
    status: "Completed",
    score: "80.05%",
    focus: [
      "Programming Fundamentals",
      "Data Structures & Algorithms",
      "Database Management Systems (DBMS)",
      "Object-Oriented Development",
      "Web Technologies",
    ],
    color: "#6D28D9",
  },
  {
    id: "edu-3",
    degree: "HSC — Class 12",
    institution: "Kalyana Sundram Higher Secondary School, Thanjavur",
    years: null,
    status: "Completed",
    score: "81.40%",
    focus: [
      "Higher Secondary Education",
      "Mathematics & Computer Science",
      "Academic Excellence",
    ],
    color: "#4C1D95",
  },
  {
    id: "edu-4",
    degree: "SSLC — Class 10",
    institution: "Kalyana Sundram Higher Secondary School, Thanjavur",
    years: null,
    status: "Completed",
    score: "77.17%",
    focus: [
      "Secondary School Leaving Certificate",
      "Science & Mathematics",
      "Foundational Studies",
    ],
    color: "#3B0764",
  },
];

export const experience = [
  {
    id: "exp-1",
    role: "Full Stack Development Intern",
    company: "Tech S Cube",
    period: "May 2026",
    type: "Internship",
    domain: "Full-Stack Web Development",
    color: "#7C3AED",
    contributions: [
      "Assisted in developing and refining responsive web pages using HTML5, CSS3, and JavaScript.",
      "Supported implementation and testing of web application features to improve usability and layout consistency.",
      "Practised debugging and understanding the frontend-to-backend workflow during full-stack development tasks.",
    ],
    tags: ["HTML5", "CSS3", "JavaScript", "Full-Stack Web", "UI/UX", "Debugging"],
  },
  {
    id: "exp-2",
    role: "IoT Intern",
    company: "Livewire, Thanjavur",
    period: "August 2024",
    type: "Internship",
    domain: "IoT & Embedded Systems",
    color: "#6D28D9",
    contributions: [
      "Worked with sensor components to identify fire-related conditions as part of the robot project.",
      "Tested sensor responses and explored how sensor inputs could trigger automated robot actions.",
      "Applied basic IoT concepts to connect sensing, monitoring, and automated response in a firefighting prototype.",
    ],
    tags: ["IoT", "Sensors", "Microcontrollers", "Automation", "Prototyping"],
  },
];

export const projects = [
  {
    id: "proj-1",
    title: "AI-Driven Dynamic Pricing System for E-Commerce",
    subtitle: "Real-time automated pricing engine & catalog management",
    group: "AI & Web Apps",
    groupTag: "AI & Web Apps",
    iconKey: "pricing",
    featured: true,
    badge: "E-Commerce System",
    description:
      "A web application for managing and optimizing e-commerce product pricing using demand, inventory, and pricing information, with a MySQL database and administrative interface.",
    tech: ["Python", "Flask", "MySQL", "HTML5", "CSS3", "JavaScript"],
    color: "#7C3AED",
    accentColor: "#4C1D95",
    github: "https://github.com/keerthi-s2005",
    highlights: [
      "Engineered automated pricing logic adjusting catalog values based on inventory parameters.",
      "Architected relational MySQL database schemas for real-time SKU, category, and pricing transactions.",
      "Built clean administrative dashboards with interactive controls to monitor catalog margins and price changes.",
      "Developed modular Flask REST endpoints connecting backend services with responsive frontend templates.",
    ],
    impact: "Streamlines e-commerce inventory management, eliminates manual price recalculations, and demonstrates end-to-end full-stack integration.",
  },
  {
    id: "proj-2",
    title: "HealthWise AI – AI-Powered Health Guidance Platform",
    subtitle: "Conversational health exploration & wellness guidance",
    group: "AI & Web Apps",
    groupTag: "AI & Web Apps",
    iconKey: "health",
    featured: false,
    badge: "AI Health Platform",
    description:
      "An AI-assisted health guidance platform designed to provide accessible wellness information through a simple conversational interface.",
    tech: ["React.js", "Python", "Flask API", "CSS"],
    color: "#6D28D9",
    accentColor: "#7C3AED",
    github: "https://github.com/keerthi-s2005",
    highlights: [
      "Constructed a responsive, empathetic user interface in React.js for intuitive query exploration.",
      "Implemented Flask API services for structured health information retrieval and suggestion generation.",
      "Designed clean symptom input flows and categorised wellness recommendation cards.",
      "Emphasized accessible typography and responsive layout across desktop and mobile screens.",
    ],
    impact: "Provides instant, structured health guidance through an inviting, conversational web interface.",
  },
  {
    id: "proj-3",
    title: "Expense Tracker Application",
    subtitle: "Personal budget analytics & cashflow monitoring",
    group: "Full-Stack Web",
    groupTag: "Full-Stack Web",
    iconKey: "expense",
    featured: false,
    badge: "Finance Application",
    description:
      "A personal finance application for recording income and expenses, organizing transactions, and visualizing spending patterns.",
    tech: ["React.js", "LocalStorage / MySQL", "Chart.js", "CSS"],
    color: "#5B21B6",
    accentColor: "#8B5CF6",
    github: "https://github.com/keerthi-s2005",
    highlights: [
      "Engineered complete CRUD operations allowing users to log, view, edit, and delete financial entries.",
      "Integrated dynamic Chart.js doughnut and bar charts for categorical expenditure visual analytics.",
      "Built persistent data state management ensuring transaction records are retained seamlessly.",
      "Designed clean financial balance overview metrics showing income, total expense, and net savings.",
    ],
    impact: "Helps users understand their spending behaviors with real-time financial tracking and visual analytics.",
  },
];

export const skillCategories = [
  {
    id: "cat-1",
    title: "Programming",
    badge: "Core Logic",
    categoryKey: "programming",
    description: "Foundational programming languages used for application logic, scripting, algorithms, and computational problem solving.",
    skills: [
      { name: "Python", iconKey: "python" },
      { name: "JavaScript", iconKey: "javascript" },
    ],
  },
  {
    id: "cat-2",
    title: "Frontend Development",
    badge: "User Interface",
    categoryKey: "frontend",
    description: "Modern web UI technologies for crafting clean, responsive, and interactive user interfaces.",
    skills: [
      { name: "React.js", iconKey: "react" },
      { name: "HTML5", iconKey: "html5" },
      { name: "CSS3", iconKey: "css3" },
    ],
  },
  {
    id: "cat-3",
    title: "Backend & Database",
    badge: "Server & Storage",
    categoryKey: "backend",
    description: "Server-side web frameworks, RESTful API design, and database management systems for reliable data storage.",
    skills: [
      { name: "Flask", iconKey: "flask" },
      { name: "MySQL", iconKey: "mysql" },
      { name: "MongoDB", iconKey: "mongodb" },
      { name: "REST APIs", iconKey: "restapi" },
    ],
  },
  {
    id: "cat-4",
    title: "Data Analytics & Tools",
    badge: "Insights & Workspace",
    categoryKey: "analytics",
    description: "Data processing libraries, visual analytics dashboards, version control systems, and modern development environments.",
    skills: [
      { name: "Pandas", iconKey: "pandas" },
      { name: "NumPy", iconKey: "numpy" },
      { name: "Scikit-learn", iconKey: "scikit" },
      { name: "Tableau", iconKey: "tableau" },
      { name: "Excel", iconKey: "excel" },
      { name: "Git", iconKey: "git" },
      { name: "GitHub", iconKey: "github" },
      { name: "VS Code", iconKey: "vscode" },
    ],
  },
];

export const certifications = [
  {
    id: "cert-1",
    title: "The Joy of Computing using Python",
    issuer: "NPTEL Online Certification",
    authority: "IIT Madras / NPTEL",
    period: "Jan - Apr 2026",
    grade: "NPTEL Certified",
    category: "Programming",
    color: "#7C3AED",
    iconKey: "python",
    description:
      "Prestigious certification in Python computing from NPTEL / IIT Madras, covering computational thinking, programming paradigms, and algorithmic problem solving.",
  },
  {
    id: "cert-2",
    title: "Data Analyst Internship Certificate",
    issuer: "Devsnet",
    authority: "Devsnet",
    period: "May 2024",
    grade: "Internship Certificate",
    category: "Data Analytics",
    color: "#6D28D9",
    iconKey: "analytics",
    description:
      "Hands-on professional data analysis certification validating real-world data processing, analysis techniques, and visual insights reporting.",
  },
];
