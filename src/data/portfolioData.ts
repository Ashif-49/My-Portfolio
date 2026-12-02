import { Project, ExperienceItem, CertificationItem, EducationItem } from '../types/portfolio';

export const PERSONAL_INFO = {
  name: "Mohammed Ashif K",
  title: "CSE Student & Aspiring Software Engineer",
  college: "V.S.B Engineering College, Karur",
  greetingPill: "Welcome to my Portfolio 👋",
  bio: "Passionate about technology, software development, and building practical solutions. I enjoy exploring programming concepts, developing applications, and continuously improving my technical skills.",
  aboutText: "I am a Computer Science and Engineering student at V.S.B Engineering College, Karur. I have a strong interest in software development and technology. I enjoy learning programming concepts, exploring new technologies, and developing practical solutions.",
  email: "mohammedashif.k786@gmail.com",
  phone: "+91 9344419100",
  location: "Pattukkottai, Tamil Nadu, India",
  locationShort: "Pattukkottai, Tamil Nadu",
  github: "https://github.com/Ashif-49",
  linkedin: "https://linkedin.com/in/mohammed-ashif786",
  resumePath: "/Mohammed_Ashif_K_Resume.pdf",
  profilePhoto: "/profile-photo-cutout.png",
  profilePhotoFallback: "/profile-photo.png",
};

export const ABOUT_HIGHLIGHTS = [
  {
    title: "Problem Solving",
    description: "Strong logical thinking and algorithmic problem solving developed through rigorous coding practice.",
    icon: "puzzle"
  },
  {
    title: "Adaptability",
    description: "Quick to embrace new tech stacks, modern developer workflows, and collaborative project environments.",
    icon: "target"
  },
  {
    title: "Continuous Learning",
    description: "Actively acquiring cloud certifications and exploring enterprise architectures and modern web ecosystems.",
    icon: "refresh"
  }
];

export const SKILLS_DATA = {
  programming: ["Java"],
  database: ["MySQL", "Database Fundamentals"],
  coreConcepts: ["Object-Oriented Programming (OOP)", "Cloud Fundamentals", "Networking Fundamentals"],
  technologies: ["React.js", "Spring Boot", "HTML", "CSS", "JavaScript"]
};

export const PROJECTS_DATA: Project[] = [
  {
    id: "expense-tracker",
    title: "Expense Tracker",
    subtitle: "React.js, Spring Boot, MySQL",
    description: "A full-stack application designed to record and monitor income and expenses through an intuitive dashboard.",
    features: [
      "Add income and expenses with detailed categorisation",
      "Update and delete transaction records seamlessly (Full CRUD)",
      "View structured transaction history with live calculations",
      "Monitor spending patterns and monthly budget distribution",
      "Responsive and modern glassmorphic dashboard interface",
      "MySQL secure and efficient relational database storage"
    ],
    technologies: ["React.js", "Spring Boot", "MySQL", "Java", "REST APIs"],
    thumbnail: "/thumb-expense-hd.png",
    githubUrl: "https://github.com/Ashif-49",
    status: "Completed"
  },
  {
    id: "aran-app",
    title: "Aran App",
    subtitle: "Women Safety Web App",
    description: "A women's safety web application designed to provide emergency and safety-related features.",
    features: [
      "Instant one-tap emergency alerts for immediate assistance",
      "Real-time location sharing with emergency contacts",
      "Safe-route guidance and proximity awareness",
      "Interactive, responsive user interface engineered for quick accessibility",
      "Clean client-side validations and reliable performance"
    ],
    technologies: ["HTML", "CSS", "JavaScript", "Java"],
    thumbnail: "/thumb-aran-hd.png",
    githubUrl: "https://github.com/Ashif-49",
    status: "Completed"
  },
  {
    id: "ai-student-management",
    title: "AI Student Management System",
    subtitle: "Academic Administration System",
    description: "An intelligent student management system designed to streamline academic workflows and administration.",
    features: [
      "Structured student profiles and enrollment records",
      "Course management and grading infrastructure",
      "Extensible architecture designed for future AI-driven insights",
      "Clean, scalable database schema and relational integrity"
    ],
    technologies: ["Java", "Database Management", "Modern Web"],
    thumbnail: "/thumb-ai-hd.png",
    githubUrl: "https://github.com/Ashif-49",
    status: "In Development"
  }
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    company: "BRAINERY SPOT TECHNOLOGY",
    period: "March 2024",
    role: "Software Engineering Intern",
    highlights: [
      "Learned and implemented Arrays, Searching, and Sorting Algorithms using Java.",
      "Strengthened problem-solving and logical-thinking skills through algorithmic challenges.",
      "Practised programming through intensive practical coding exercises.",
      "Improved understanding of algorithm efficiency, time complexity, and data manipulation."
    ]
  }
];

export const CERTIFICATIONS_DATA: CertificationItem[] = [
  {
    id: "sap-abap-cloud",
    title: "SAP Certified – Back-End Developer – ABAP Cloud",
    issuer: "SAP",
    platform: "SAP / Credly",
    category: "Enterprise Cloud Development",
    badgeLabel: "Verified Credential",
    buttonLabel: "View Credential",
    url: "https://www.credly.com/badges/eb789d0b-c788-435f-9236-8ad28c7a52b3/public_url",
    verified: true
  },
  {
    id: "aws-cloud-101",
    title: "AWS Educate Introduction to Cloud 101 – Training Badge",
    issuer: "AWS Educate",
    platform: "AWS Educate / Credly",
    category: "Cloud Fundamentals",
    badgeLabel: "Verified Badge",
    buttonLabel: "View Credential",
    url: "https://www.credly.com/badges/26932b12-b281-441f-8d0e-6f1e946ceeb4/public_url",
    verified: true
  },
  {
    id: "aws-cloud-practitioner",
    title: "AWS Cloud Practitioner Essentials",
    issuer: "Amazon Web Services",
    platform: "AWS Skill Builder",
    category: "Cloud Computing",
    badgeLabel: "Official Training",
    buttonLabel: "View Training",
    url: "https://skillbuilder.aws/learn/94T2BEN85A/aws-cloud-practitioner-essentials/8D79F3AVR7",
    verified: true
  }
];

export const EDUCATION_DATA: EducationItem[] = [
  {
    degree: "B.E. in Computer Science and Engineering",
    institution: "V.S.B Engineering College, Karur",
    period: "2023 - 2027 (Expected)",
    score: "CGPA: 7.86 / 10",
    details: "Key coursework: Object-Oriented Programming, Database Systems, Cloud Computing, Networking, Operating Systems."
  },
  {
    degree: "Higher Secondary Education (Class XII)",
    institution: "Laurel Hr. Sec. School",
    period: "2023",
    score: "Score: 71.3%",
    details: "Major: Physics, Chemistry, Mathematics, Computer Science."
  },
  {
    degree: "SSLC (Class X)",
    institution: "Saradha Vidhyala Matric School",
    period: "2022",
    score: "Result: Pass",
    details: "Foundational secondary school education with academic excellence."
  }
];
