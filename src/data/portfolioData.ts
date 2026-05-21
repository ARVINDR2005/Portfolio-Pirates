// portfolioData.ts – All content for Arvind R's portfolio

export const personalInfo = {
  name: "Arvind R",
  title: "AI/ML Engineer & Full Stack Developer",
  email: "arvindravi005@gmail.com",
  phone: "+91 8122577433",
  linkedin: "https://www.linkedin.com/in/arvindravi05/",
  github: "https://github.com/ARVINDR2005",
  tagline:
    "Building intelligent systems, scalable applications, and impactful real-world solutions — one voyage at a time.",
  about: `Arvind R is a passionate Computer Science Engineering student at Kongu Engineering College with strong interests in Artificial Intelligence, Machine Learning, Full Stack Development, IoT, and scalable backend systems. He enjoys building impactful real-world solutions involving intelligent automation, renewable energy optimization, disaster monitoring systems, and AI-powered tools. He is a fast learner with excellent leadership and problem-solving skills who actively participates in hackathons and innovative projects.`,
};

export const skills = [
  {
    category: "Programming Languages",
    icon: "FaCode",
    items: [
      { name: "Python", level: 90 },
      { name: "Java", level: 82 },
      { name: "JavaScript", level: 78 },
      { name: "TypeScript", level: 70 },
      { name: "C", level: 75 },
    ],
  },
  {
    category: "Frontend",
    icon: "FaReact",
    items: [
      { name: "React.js", level: 80 },
      { name: "HTML/CSS", level: 88 },
      { name: "Tailwind CSS", level: 78 },
      { name: "Framer Motion", level: 72 },
    ],
  },
  {
    category: "Backend & Database",
    icon: "FaServer",
    items: [
      { name: "Node.js", level: 75 },
      { name: "Express.js", level: 70 },
      { name: "MongoDB", level: 72 },
      { name: "MySQL", level: 68 },
      { name: "REST APIs", level: 80 },
    ],
  },
  {
    category: "AI / ML",
    icon: "FaBrain",
    items: [
      { name: "TensorFlow", level: 78 },
      { name: "Scikit-learn", level: 80 },
      { name: "NLP", level: 72 },
      { name: "Computer Vision", level: 70 },
      { name: "Data Analysis", level: 82 },
    ],
  },
  {
    category: "IoT & Hardware",
    icon: "FaMicrochip",
    items: [
      { name: "Arduino", level: 75 },
      { name: "RFID/NFC", level: 70 },
      { name: "Sensors & Actuators", level: 72 },
      { name: "Embedded Systems", level: 65 },
    ],
  },
  {
    category: "Dev Tools",
    icon: "FaTools",
    items: [
      { name: "Git & GitHub", level: 88 },
      { name: "VS Code", level: 92 },
      { name: "Postman", level: 80 },
      { name: "Linux", level: 70 },
      { name: "Docker (basics)", level: 55 },
    ],
  },
];

export const experience = [
  {
    company: "Combo Square",
    role: "Developer / Innovator",
    duration: "Current",
    type: "current",
    description:
      "Currently developing an IoT-enabled Smart Shopping Cart using Arduino, Node.js, RFID/NFC technology, and load sensors to automate product scanning and billing systems for improving retail checkout efficiency.",
    tech: ["Arduino", "Node.js", "RFID/NFC", "IoT", "Load Sensors"],
  },
];

export const projects = [
  {
    id: 1,
    title: "Hybrid Renewable Energy Generation Solution",
    description:
      "Designed a data-driven hybrid solar and wind energy management system that predicts power generation, optimizes battery usage, and ensures reliable energy supply for public-sector campuses.",
    tech: ["Python", "Machine Learning", "Weather APIs", "Solar & Wind Data"],
    year: "2025",
    github: "#",
    demo: "#",
    category: "AI/ML",
    icon: "⚡",
  },
  {
    id: 2,
    title: "Satellite-Based Disaster Monitoring System",
    description:
      "Developed a deep learning-based wildfire detection system using satellite imagery for real-time disaster monitoring and early alerts using ResNet architecture.",
    tech: ["Python", "TensorFlow", "ResNet", "MODIS/VIIRS Imagery"],
    year: "2024–2025",
    github: "#",
    demo: "#",
    category: "Deep Learning",
    icon: "🛰️",
  },
  {
    id: 3,
    title: "Resume Revolution – AI Resume Optimizer",
    description:
      "Built an AI-powered resume analysis platform that improves resumes and tailors them according to job descriptions using NLP and Machine Learning techniques.",
    tech: ["Java", "MongoDB", "HTML/CSS", "NLP", "JSON"],
    year: "2024–2025",
    github: "#",
    demo: "#",
    category: "AI/NLP",
    icon: "📄",
  },
  {
    id: 4,
    title: "Smart Shopping Cart",
    description:
      "An IoT-powered automated retail cart capable of product scanning and instant billing using RFID/NFC and sensor integration for seamless checkout.",
    tech: ["Arduino", "Node.js", "RFID/NFC", "IoT"],
    year: "2025",
    github: "#",
    demo: "#",
    category: "IoT",
    icon: "🛒",
  },
];

export const achievements = [
  {
    id: 1,
    title: "Smart India Hackathon 2025",
    award: "Finalist",
    detail: "PS-25105 – Government of Rajasthan",
    icon: "🏆",
    year: "2025",
    color: "#FACC15",
  },
  {
    id: 2,
    title: "Tamil Mandram Hackathon",
    award: "2nd Prize",
    detail: "Tamil Audio to Tamil Document Converter",
    icon: "🥈",
    year: "2024",
    color: "#CBD5E1",
  },
  {
    id: 3,
    title: "Hackbuzz '25",
    award: "2nd Prize",
    detail: "Satellite Disaster Monitoring System",
    icon: "🥈",
    year: "2025",
    color: "#CBD5E1",
  },
  {
    id: 4,
    title: "Bytes India Hackathon 1.0",
    award: "Top 25 Teams",
    detail: "Among 130+ teams – Resume Revolution Project",
    icon: "🎖️",
    year: "2024",
    color: "#B45309",
  },
  {
    id: 5,
    title: "State Level Archery Tournament",
    award: "Gold Medal",
    detail: "State level competition 2021–2022",
    icon: "🏅",
    year: "2022",
    color: "#FACC15",
  },
];

export const education = [
  {
    institution: "Kongu Engineering College",
    degree: "BE Computer Science and Engineering",
    duration: "2023 – 2027",
    gpa: "7.81",
    location: "Erode, Tamil Nadu",
  },
  {
    institution: "Velammal School, Karur",
    degree: "Higher Secondary Education",
    duration: "2022 – 2023",
    gpa: null,
    location: "Karur, Tamil Nadu",
  },
];

export const certifications = [
  {
    title: "Oracle Java SE17 Developer",
    issuer: "Oracle",
    validity: "2025 – 2026",
    icon: "☕",
    color: "#FACC15",
  },
];

export const languages = [
  {
    name: "English",
    level: "Professional Proficiency",
    proficiency: 90,
    flag: "🇬🇧",
  },
  {
    name: "Tamil",
    level: "Native Proficiency",
    proficiency: 100,
    flag: "🇮🇳",
  },
  {
    name: "Hindi",
    level: "Elementary Proficiency",
    proficiency: 40,
    flag: "🇮🇳",
  },
];

export const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Achievements", href: "#achievements" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];
