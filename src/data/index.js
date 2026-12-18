// ============================================================
// src/data/index.js – Centralized Portfolio Data (Keerthiga Sri S)
// ============================================================

export const NAV_LINKS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export const personalInfo = {
  name: 'Keerthiga Sri S',
  initials: 'KS',
  role: 'Full-Stack Developer',
  subRoles: ['Python', 'Data Analytics', 'MCA Student'],
  heroDescription:
    'I build web apps with React and Python, from pricing tools to personal finance dashboards.',
  tagline:
    'Building web applications with React and Python, and turning data into useful insights.',
  availability: 'Available for Opportunities',
  location: 'Thanjavur, Tamil Nadu, India',
  email: 'keerthigasris2805@gmail.com',
  linkedin: 'https://www.linkedin.com/in/keerthiga-sri-s-843105298',
  github: 'https://github.com/keerthi-s2005',
  portfolioRepo: 'https://github.com/keerthi-s2005/my-portfolio',
  portfolioUrl: 'https://keerthigasri.vercel.app',
  resumeUrl: '/Keerthiga_Resume.pdf',
  heroTechBadges: [
    { name: 'Python', iconKey: 'python' },
    { name: 'React', iconKey: 'react' },
    { name: 'Flask', iconKey: 'flask' },
    { name: 'MySQL', iconKey: 'mysql' },
    { name: 'JavaScript', iconKey: 'javascript' },
    { name: 'Pandas', iconKey: 'pandas' },
  ],
};

export const aboutContent = {
  eyebrow: 'About Me',
  titleStart: 'Building Practical',
  titleHighlight: 'Web & Data Solutions',
  subtitle:
    'Grounded in computer science fundamentals, full-stack engineering, and analytical problem solving.',
  sections: [
    {
      id: 'background',
      label: 'Background & Experience',
      text: 'I hold a B.Sc. in Computer Science and am currently pursuing my Master of Computer Applications (MCA) at Periyar University. Through internships at Tech S-Cube in Full Stack Development and Livewire in IoT prototyping, I gained hands-on experience connecting responsive interfaces, backend workflows, and hardware-triggered logic.',
    },
    {
      id: 'what-i-build',
      label: 'What I Build',
      text: 'I develop end-to-end web applications using React.js, JavaScript, Python, Flask, MySQL, and SQLite—covering clean UI architecture, RESTful endpoints, relational schema design, and machine learning integration.',
    },
    {
      id: 'goals',
      label: 'Interests & Learning Goals',
      text: 'My technical interests sit at the intersection of full-stack web engineering, data analytics with Pandas and Tableau, and AI-powered applications. I am currently deepening my skills in scalable backend API design, machine learning workflows with Scikit-learn, and frontend performance optimization.',
    },
  ],
  seeking: {
    label: 'Opportunities I Am Seeking',
    text: 'Full-Stack Developer, Python Developer, and Data Analytics internships or entry-level engineering roles where I can contribute to real products and grow alongside experienced teams.',
  },
  pillars: [
    {
      iconKey: 'code',
      title: 'Full-Stack Web Engineering',
      desc: 'Designing accessible React.js and HTML/CSS interfaces backed by modular Flask APIs and structured MySQL or SQLite databases.',
    },
    {
      iconKey: 'analytics',
      title: 'Python & Data Analytics',
      desc: 'Cleaning, analyzing, and visualizing structured datasets using Python, Pandas, NumPy, Excel, and Tableau.',
    },
    {
      iconKey: 'ai',
      title: 'Applied AI & ML Solutions',
      desc: 'Integrating practical machine learning models such as Random Forest Regression into web applications alongside guided wellness tools.',
    },
  ],
};

export const skillCategories = [
  {
    id: 'cat-programming',
    title: 'Programming Languages',
    categoryKey: 'programming',
    skills: [
      { name: 'Python', iconKey: 'python' },
      { name: 'JavaScript', iconKey: 'javascript' },
    ],
  },
  {
    id: 'cat-frontend',
    title: 'Frontend Development',
    categoryKey: 'frontend',
    skills: [
      { name: 'React.js', iconKey: 'react' },
      { name: 'HTML5', iconKey: 'html5' },
      { name: 'CSS3', iconKey: 'css3' },
    ],
  },
  {
    id: 'cat-backend',
    title: 'Backend Development',
    categoryKey: 'backend',
    skills: [
      { name: 'Flask', iconKey: 'flask' },
      { name: 'REST APIs', iconKey: 'restapi' },
    ],
  },
  {
    id: 'cat-database',
    title: 'Database Management',
    categoryKey: 'database',
    skills: [
      { name: 'MySQL', iconKey: 'mysql' },
      { name: 'SQLite', iconKey: 'sqlite' },
      { name: 'MongoDB', iconKey: 'mongodb' },
    ],
  },
  {
    id: 'cat-analytics',
    title: 'Data Analytics',
    categoryKey: 'analytics',
    skills: [
      { name: 'Pandas', iconKey: 'pandas' },
      { name: 'NumPy', iconKey: 'numpy' },
      { name: 'Tableau', iconKey: 'tableau' },
      { name: 'Excel', iconKey: 'excel' },
    ],
  },
  {
    id: 'cat-tools',
    title: 'Developer Tools',
    categoryKey: 'tools',
    skills: [
      { name: 'Git', iconKey: 'git' },
      { name: 'GitHub', iconKey: 'github' },
      { name: 'VS Code', iconKey: 'vscode' },
    ],
  },
  {
    id: 'cat-ai',
    title: 'AI & Machine Learning',
    categoryKey: 'ai',
    skills: [{ name: 'Scikit-learn', iconKey: 'scikit' }],
  },
];

export const projects = [
  {
    id: 'proj-1',
    number: '01',
    shortTitle: 'Dynamic Pricing System',
    title: 'AI-Driven Dynamic Pricing System',
    fullTitle: 'AI-Driven Dynamic Pricing System for E-Commerce',
    subtitle: 'Random Forest Regression price estimation & Flask e-commerce application',
    category: 'AI & Machine Learning',
    badge: 'E-Commerce ML',
    iconKey: 'pricing',
    pastelTone: 'lavender',
    description:
      'A Flask-based e-commerce web application that estimates dynamic product prices using a Random Forest Regression model driven by demand, stock levels, cart activity, competitor pricing, and time of day.',
    technologies: [
      { name: 'Python', iconKey: 'python' },
      { name: 'Flask', iconKey: 'flask' },
      { name: 'Scikit-learn', iconKey: 'scikit' },
      { name: 'Pandas', iconKey: 'pandas' },
      { name: 'NumPy', iconKey: 'numpy' },
      { name: 'SQLite', iconKey: 'sqlite' },
    ],
    githubUrl: 'https://github.com/keerthi-s2005/AI-Dynamic-Pricing-System',
    liveDemoUrl: null,
    image: {
      type: 'conceptual-illustration',
      alt: 'Conceptual illustration of AI-Driven Dynamic Pricing System featuring product pricing curve, Flask workflow, Random Forest model, and SQLite database',
      caption: 'Conceptual illustration · Flask, Random Forest Regression & SQLite workflow',
    },
    caseStudy: {
      overview:
        'A Flask-based e-commerce application that predicts dynamic product prices with a Random Forest Regressor alongside product catalog browsing, cart and checkout endpoints, an admin interface, and sales statistics.',
      problemStatement:
        'Static product pricing cannot adapt smoothly to shifting customer demand, remaining stock levels, cart activity, competitor prices, and time-of-day trends.',
      solution:
        'Integrated a Scikit-learn Random Forest Regression model trained with NumPy and Pandas into a Flask backend with automatic SQLite initialization, exposing price estimation, cart/checkout flows, and an admin sales view.',
      contribution:
        'Developed the Flask application routes, integrated the trained Random Forest price prediction pipeline, and built the catalog, cart, and admin interface backed by SQLite.',
      features: [
        'Estimates dynamic product prices using Random Forest Regression from demand, stock, cart activity, competitor price, and hour of day.',
        'Includes a product catalogue with category-based views plus cart and checkout endpoints.',
        'Provides an admin page and sales statistics endpoint for reviewing store activity.',
        'Automatically initializes the SQLite database on startup with a separate model training script.',
      ],
      architecture:
        'Flask web controller layer -> Scikit-learn Random Forest model inference (Pandas/NumPy) -> SQLite relational database.',
      challenges:
        'Aligning model input features between the training script and live Flask inference endpoints while keeping checkout and catalog flows reliable.',
      learningOutcomes:
        'Gained hands-on experience deploying a Scikit-learn regression model inside a Flask web application and managing automatic SQLite schema initialization.',
    },
  },
  {
    id: 'proj-2',
    number: '02',
    shortTitle: 'HealthWise AI',
    title: 'HealthWise AI',
    fullTitle: 'HealthWise AI – Health Risk Estimation & Wellness Guidance Platform',
    subtitle: 'React + Vite frontend, Flask REST API, MySQL & Random Forest health risk estimation',
    category: 'AI & Web Apps',
    badge: 'Wellness & ML',
    iconKey: 'health',
    pastelTone: 'mint',
    description:
      'A full-stack wellness platform pairing a React and Vite interface with a Python Flask API and MySQL database to calculate BMI, record health profiles, estimate health risk levels using a Random Forest Classifier, and deliver structured lifestyle guidance.',
    technologies: [
      { name: 'React.js', iconKey: 'react' },
      { name: 'Python', iconKey: 'python' },
      { name: 'Flask', iconKey: 'flask' },
      { name: 'MySQL', iconKey: 'mysql' },
      { name: 'Scikit-learn', iconKey: 'scikit' },
      { name: 'CSS3', iconKey: 'css3' },
    ],
    githubUrl: 'https://github.com/keerthi-s2005/HealthWise-AI',
    liveDemoUrl: null,
    image: {
      type: 'conceptual-illustration',
      alt: 'Conceptual illustration of HealthWise AI showing wellness symbol, heartbeat line, Random Forest risk estimation, and MySQL health records',
      caption: 'Conceptual illustration · React, Flask API, MySQL & Random Forest Classifier',
    },
    caseStudy: {
      overview:
        'A decoupled full-stack web application built with React, Vite, Python Flask, and MySQL that enables users to register, calculate BMI, log health profiles, run AI-based health risk estimation, and review dietary, exercise, and lifestyle guidance.',
      problemStatement:
        'Personal wellness metrics such as BMI, blood pressure, and daily lifestyle habits are often tracked separately without unified context or structured, accessible preventive guidance.',
      solution:
        'Built a React and Vite client connected to modular Flask REST APIs (/api/auth, /api/bmi, /api/health, /api/predict, /api/recommendations), backed by a MySQL schema and a Scikit-learn Random Forest Classifier with clear educational disclaimers.',
      contribution:
        'Developed the React frontend views (Home, Assessment, Dashboard, Result, AI Tools), implemented Flask REST blueprints and authentication, designed the MySQL relational schema, and integrated the BMI and Random Forest risk estimation services.',
      features: [
        'User registration and login endpoints with hashed password storage and React Router navigation.',
        'Automatic BMI calculation and category classification alongside persistent MySQL health records.',
        'Random Forest Classifier health risk estimation (/api/predict) returning Low, Moderate, or High risk levels for educational demonstration.',
        'Rule-based dietary, exercise, and lifestyle wellness guidance (/api/recommendations) with PDF export via jsPDF.',
      ],
      architecture:
        'React + Vite SPA (React Router + jsPDF) -> Python Flask REST API blueprints -> Scikit-learn Random Forest Classifier + MySQL relational database.',
      challenges:
        'Aligning health assessment inputs consistently between React forms, the BMI calculation service, and the trained Random Forest feature pipeline while presenting educational disclaimers clearly.',
      learningOutcomes:
        'Gained hands-on experience structuring multi-blueprint Flask REST APIs, connecting React applications to MySQL-backed endpoints, and serving Scikit-learn classification models.',
    },
  },
  {
    id: 'proj-3',
    number: '03',
    shortTitle: 'Expense Tracker',
    title: 'Expense Tracker',
    fullTitle: 'Expense Tracker Application',
    subtitle: 'Full-stack personal expense tracking, budget goals, filtering & report export',
    category: 'Full-Stack Web',
    badge: 'Finance App',
    iconKey: 'expense',
    pastelTone: 'blue',
    description:
      'A full-stack expense tracking web application built with Python Flask, MySQL, and HTML, CSS, and JavaScript featuring user authentication, security-question password recovery, expense CRUD management, budget goals, category/date filtering, and CSV/PDF report export.',
    technologies: [
      { name: 'Python', iconKey: 'python' },
      { name: 'Flask', iconKey: 'flask' },
      { name: 'MySQL', iconKey: 'mysql' },
      { name: 'HTML5', iconKey: 'html5' },
      { name: 'CSS3', iconKey: 'css3' },
      { name: 'JavaScript', iconKey: 'javascript' },
    ],
    githubUrl: 'https://github.com/keerthi-s2005/Expense-tracker',
    liveDemoUrl: null,
    image: {
      type: 'conceptual-illustration',
      alt: 'Conceptual illustration of Expense Tracker showing wallet, abstract spending chart, category icons, and MySQL budget workflow',
      caption: 'Conceptual illustration · Flask, MySQL, filtering & report export workflow',
    },
    caseStudy: {
      overview:
        'A full-stack personal finance web application with a Python Flask backend, MySQL relational schema, and HTML/CSS/JavaScript frontend for managing daily expenses, tracking budget goals, and exporting reports.',
      problemStatement:
        'Tracking day-to-day spending manually across notebooks or spreadsheets makes it difficult to filter expenses by category or date, monitor category budgets, and review periodic summaries.',
      solution:
        'Created a Flask and MySQL web application with user registration, login, and security-question password recovery, CRUD expense management, budget goal tracking, summary dashboards, category/date filters, and CSV/PDF export.',
      contribution:
        'Implemented the Flask backend routes, MySQL schema (users, expenses, categories, budget, and budget_goals), authentication and recovery flows, expense CRUD handlers, and frontend dashboard pages.',
      features: [
        'User registration, login, and security-question password recovery flows.',
        'Full CRUD operations to add, view, and manage personal expense records and category budget goals.',
        'Dashboard summaries with category and date filtering.',
        'CSV/PDF expense report export support backed by a structured MySQL schema.',
      ],
      architecture:
        'Modular full-stack architecture: HTML/CSS/JavaScript frontend -> Python Flask backend -> MySQL relational database.',
      challenges:
        'Validating filtered date and category queries cleanly on the backend while keeping summary totals and budget goal statuses accurate across edits and deletions.',
      learningOutcomes:
        'Practised full-stack Flask routing, relational MySQL schema design, session-based authentication, and structured financial reporting.',
    },
  },
];

export const experience = [
  {
    id: 'exp-1',
    role: 'Full Stack Development Intern',
    company: 'Tech S-Cube',
    period: 'June 2026',
    type: 'Internship',
    domain: 'Full-Stack Web Development',
    contributions: [
      'Assisted in developing and refining responsive web pages using HTML5, CSS3, and JavaScript.',
      'Supported implementation and testing of web application features to improve usability and layout consistency.',
      'Practised debugging and tracing frontend-to-backend data workflows across full-stack tasks.',
    ],
    outcome:
      'Strengthened practical web debugging habits and hands-on understanding of end-to-end application delivery.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Full-Stack Web', 'Debugging'],
  },
  {
    id: 'exp-2',
    role: 'IoT Intern',
    company: 'Livewire, Thanjavur',
    period: 'August 2024',
    type: 'Internship',
    domain: 'IoT & Embedded Systems',
    contributions: [
      'Worked with sensor components to detect fire-related environmental conditions for a firefighting robot project.',
      'Tested sensor response behavior and evaluated how input thresholds trigger automated robot actions.',
      'Applied foundational IoT concepts connecting sensing, monitoring, and automated actuation in a prototype.',
    ],
    outcome:
      'Gained practical experience testing hardware-software feedback loops and real-time sensor validation.',
    tags: ['IoT', 'Sensors', 'Microcontrollers', 'Automation', 'Prototyping'],
  },
];

export const education = [
  {
    id: 'edu-1',
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Periyar University',
    years: '2025 – 2027',
    status: 'Currently Pursuing',
    score: null,
    focus: [
      'Advanced Web Architecture',
      'Relational Databases & MySQL',
      'Software Engineering',
      'Python & Data Systems',
    ],
  },
  {
    id: 'edu-2',
    degree: 'Bachelor of Science in Computer Science (B.Sc. CS)',
    institution:
      'Kunthavai Naachiyaar Government Arts and Science College for Women, Thanjavur',
    years: '2022 – 2025',
    status: 'Completed',
    score: '80.05%',
    focus: [
      'Programming Fundamentals',
      'Data Structures & Algorithms',
      'Database Management Systems',
      'Object-Oriented Development',
      'Web Technologies',
    ],
  },
  {
    id: 'edu-3',
    degree: 'HSC — Class 12',
    institution: 'Kalyana Sundram Higher Secondary School, Thanjavur',
    years: null,
    status: 'Completed',
    score: '81.40%',
    focus: ['Mathematics & Computer Science', 'Higher Secondary Education'],
  },
  {
    id: 'edu-4',
    degree: 'SSLC — Class 10',
    institution: 'Kalyana Sundram Higher Secondary School, Thanjavur',
    years: null,
    status: 'Completed',
    score: '77.17%',
    focus: ['Science & Mathematics', 'Secondary School Leaving Certificate'],
  },
];

export const certifications = [
  ['tech-scube','Full Stack Development','Tech S-Cube','June 2026','Internship'],
  ['devnest','Data Analytics','Devnest, Inc.','May 2026','Internship'],
  ['nptel','The Joy of Computing using Python','NPTEL · IIT Madras','Jan – Apr 2026','Course'],
  ['cloud','Google Cloud Computing','Naan Mudhalvan · SmartBridge','Oct 2025','Course'],
  ['livewire','Fire Fighting Robot using IoT','Livewire, Thanjavur','Aug 2024','Internship'],
].map(([id,title,issuer,period,category]) => ({
  id,title,issuer,period,category,
  thumb: '/certificates/'+id+'-small.jpg',
  image: '/certificates/'+id+'.jpg',
  fileUrl: '/certificates/'+id+'.pdf'
}));
