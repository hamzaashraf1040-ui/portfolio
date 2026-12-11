export interface ProjectDetails {
  problem: string;
  role: string;
  decision: string;
  challenge: string;
}

export interface Project {
  id: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  tags: string[];
  githubUrl: string;
  liveUrl?: string;
  liveLabel?: string;
  badge?: string;
  image: string;
  highlights: string[];
  category: string;
  details: ProjectDetails;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  year: string;
  duration?: string;
  verificationCode?: string;
  credentialUrl?: string;
  skills: string[];
  description: string;
}

export interface ExperienceItem {
  index: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  bullets: string[];
  tags: string[];
}

export interface SkillItem {
  name: string;
  category: 'Frontend' | 'Backend' | 'Database' | 'Tools';
  proficiency?: string;
  iconName: string;
  description: string;
}

export const portfolioData = {
  personal: {
    name: "Hamza Ashraf",
    logoText: "hamza.dev",
    role: "Full-Stack & Back-End Developer",
    heroGreeting: "Hello, I'm",
    heroBio: "I build scalable back-end systems and modern web applications using Node.js, Express, MongoDB, Angular, TypeScript and CSS.",
    aboutHeading: "Turning ideas into digital experiences.",
    aboutP1: "I'm Hamza Ashraf, a current college student and Full-Stack / Back-End Developer who enjoys building modern, scalable, and user-friendly web applications.",
    aboutP2: "Completed the NTI MEAN Stack program (3 months, 210 hours), with Medlink as the final project. Specialized in building end-to-end web applications using MongoDB, Express, Angular, and Node.js.",
    email: "hamza.ashraf1040@gmail.com",
    phone: "+20 1003985193",
    location: "Giza / Cairo, Egypt",
    avatar: "./assets/hamza-profile.jpg",
    socials: {
      github: "https://github.com/hamzaashraf1040-ui",
      linkedin: "https://www.linkedin.com/in/hamza-ashraf-761308399",
      email: "mailto:hamza.ashraf1040@gmail.com"
    },
    availability: {
      // TODO: Add expected graduation year for Al-Azhar University
      education: "Faculty of Arabic Language, Al-Azhar University",
      militaryService: "Postponed (student)",
      openTo: "Internship / Junior Back-End & Full-Stack roles · Full-time or Part-time · Remote, Hybrid, or On-site (Cairo/Giza)"
    },
    featureCards: [
      {
        title: "Development",
        desc: "Angular, Node.js, Express, MongoDB & TypeScript. Focused on responsive architectures and clean code."
      },
      {
        title: "Continuous Learning",
        // TODO: Replace with what you are actually learning now
        desc: "[WHAT I AM ACTUALLY LEARNING NOW]"
      }
    ],
    focusBanner: {
      eyebrow: "CURRENTLY FOCUSED ON",
      heading: "Creating scalable, high-performance web applications and fluid digital experiences."
    }
  },

  certifications: [
    {
      id: "cert-1",
      title: "Full-Stack Web Development (MEAN)",
      issuer: "National Telecommunication Institute (NTI)",
      year: "2026",
      duration: "3 months · 210 hours (07/2026 – 10/2026)",
      skills: ["MongoDB", "Express.js", "Angular", "Node.js", "TypeScript", "REST APIs"],
      description: "Intensive government-accredited program (3 months, 210 hours) covering database design, REST APIs, authentication, and single-page applications.",
      credentialUrl: "https://nti.sci.eg"
    },
    {
      id: "cert-2",
      title: "The Complete Node.js Course (RESTful Web Services with Node.js, Express, and MongoDB)",
      issuer: "Mahara-Tech (ITI Platform)",
      year: "2026",
      duration: "8 hours · Completed 11 Dec 2026",
      verificationCode: "xum42BEHhS",
      skills: ["Node.js", "Express.js", "MongoDB", "REST APIs"],
      description: "Online course covering RESTful web services architecture with Node.js, Express, and MongoDB.",
      credentialUrl: "https://maharatech.gov.eg/mod/customcert/verify_certificate.php?code=xum42BEHhS&qrcode=1"
    }
  ],

  experience: [
    {
      index: "01",
      role: "Full-Stack MEAN Developer Trainee",
      organization: "National Telecommunication Institute (NTI), Egypt",
      location: "Giza, Egypt",
      period: "07/2026 – 10/2026",
      bullets: [
        "Built full-stack web applications using MongoDB, Express.js, Angular, Node.js, and TypeScript.",
        "Implemented RESTful APIs with JWT authentication, custom middleware, bcrypt password hashing, and role-based access control (RBAC).",
        "Worked with MongoDB database schemas using Mongoose indexing, population, and aggregation pipelines.",
        "Built modular Angular SPA components with reactive forms, HTTP interceptors, and route guards."
      ],
      tags: ["MongoDB", "Express.js", "Angular", "Node.js", "TypeScript", "REST APIs"]
    },
    {
      index: "02",
      role: "Web Designer & Developer Trainee",
      organization: "National Telecommunication Institute (NTI), Egypt",
      location: "Cairo, Egypt",
      // TODO: Confirm exact start and end dates for NTI Web Designer & Developer Trainee
      period: "06/2026 – 07/2026",
      bullets: [
        "Built accessible web pages using semantic HTML5 and CSS standards.",
        "Implemented interactive UI behaviors with Vanilla JavaScript, DOM manipulation, and smooth transitions.",
        "Practiced mobile-first responsive design principles across different screen sizes."
      ],
      tags: ["HTML5", "CSS", "JavaScript", "Responsive Design", "UI/UX"]
    }
  ],

  // TODO: Add Swagger/OpenAPI, Jest, and Supertest (and a 'Testing' category) only after implementing them in Gym_Project_BackEnd
  skills: [
    { name: "Angular", category: "Frontend", iconName: "SiAngular", description: "SPAs & Reactive Forms" },
    { name: "TypeScript", category: "Frontend", iconName: "SiTypescript", description: "Type-Safe Architecture" },
    { name: "JavaScript", category: "Frontend", iconName: "SiJavascript", description: "ES6+ Modern Syntax" },
    { name: "Bootstrap", category: "Frontend", iconName: "SiBootstrap", description: "Responsive Framework" },
    { name: "HTML5", category: "Frontend", iconName: "SiHtml5", description: "Semantic Markup" },
    { name: "CSS", category: "Frontend", iconName: "SiCss", description: "Flexbox, Grid & Animation" },
    { name: "Node.js", category: "Backend", iconName: "SiNodedotjs", description: "Server-side Runtime" },
    { name: "Express.js", category: "Backend", iconName: "SiExpress", description: "REST APIs & Middleware" },
    { name: "REST APIs", category: "Backend", iconName: "TbApi", description: "Endpoints & JSON Data" },
    { name: "MongoDB", category: "Database", iconName: "SiMongodb", description: "NoSQL & Mongoose ODM" },
    { name: "Mongoose", category: "Database", iconName: "SiMongoose", description: "MongoDB ODM & Schemas" },
    { name: "Git", category: "Tools", iconName: "SiGit", description: "Version Control" },
    { name: "GitHub", category: "Tools", iconName: "SiGithub", description: "Collaboration & Repos" },
    { name: "Postman", category: "Tools", iconName: "SiPostman", description: "API Testing & Docs" },
    { name: "Vite", category: "Tools", iconName: "SiVite", description: "Lightning-fast Build Tool" }
  ] as SkillItem[],

  projects: [
    {
      id: "medlink-app",
      index: "01",
      title: "Medlink — Healthcare Platform",
      tagline: "Connected Patient & Doctor Appointment System",
      badge: "Final Project — NTI MEAN",
      description: "A full-stack medical management web application connecting patients, doctors, and clinics. Features instant appointment booking, patient medical history records, and doctor schedule management with a clean, reassuring UI.",
      tags: ["Angular", "Node.js", "Express", "MongoDB", "TypeScript"],
      githubUrl: "https://github.com/AhmedMohammeFarouq/Medlink",
      liveUrl: "https://github.com/AhmedMohammeFarouq/Medlink",
      image: "medlink",
      highlights: [
        "Patient appointment scheduling & calendar syncing",
        "Doctor profile verification and specialization filtering",
        "Secure health record management with encrypted storage",
        "Responsive, accessible patient portal"
      ],
      category: "Full-Stack",
      details: {
        problem: "TODO: Describe the problem Medlink solves.",
        role: "TODO: Describe your specific role in the Medlink team.",
        decision: "TODO: Describe a key technical decision you made and why.",
        challenge: "TODO: Describe a challenge you faced and how you solved it."
      }
    },
    {
      id: "gym-backend",
      index: "02",
      title: "Gym Management System",
      tagline: "RESTful Backend & Admin API",
      description: "A RESTful backend API for gym management. Handles member registration, recurring subscriptions, trainer scheduling, and customized workout tracking with JWT authentication and role-based permissions.",
      tags: ["Node.js", "Express.js", "MongoDB", "Mongoose", "JWT", "REST API"],
      githubUrl: "https://github.com/Mo7amedTa7a/Gym_Project_BackEnd",
      // TODO: Replace /api-docs with the deployed Swagger URL once hosted
      liveUrl: "/api-docs",
      liveLabel: "API Docs",
      image: "gym",
      highlights: [
        "Complete CRUD for members, plans, workouts & trainers",
        "JWT Authentication & authorization middleware",
        "Mongoose aggregation pipelines for gym analytics",
        "Interactive error handling and data sanitation"
      ],
      category: "Backend",
      details: {
        problem: "TODO: Describe the problem the Gym Management API solves.",
        role: "TODO: Describe your role in building this backend API.",
        decision: "TODO: Describe a key technical decision (e.g., schema design, RBAC, aggregation) and why.",
        challenge: "TODO: Describe a challenge you faced and how you solved it."
      }
    },
    {
      id: "event-management",
      index: "03",
      title: "Event Management Platform",
      tagline: "Event Discovery & Registration Portal",
      description: "A full-featured event management platform allowing organizers to publish conferences and meetups while users browse, filter, and register for tickets. Features real-time seat availability and attendee management.",
      tags: ["Angular", "Node.js", "Express", "MongoDB", "TypeScript", "JWT"],
      githubUrl: "https://github.com/hamzaashraf1040-ui/event_management",
      liveUrl: "https://github.com/hamzaashraf1040-ui/event_management",
      image: "event",
      highlights: [
        "Event creation with multi-tier ticket types",
        "Category search, date filters & venue mapping",
        "User ticket dashboard with QR code verification",
        "Role-based access for organizers and attendees"
      ],
      category: "Full-Stack",
      details: {
        problem: "TODO: Describe the problem the Event Management platform solves.",
        role: "TODO: Describe your role in building this project.",
        decision: "TODO: Describe a key technical decision you made and why.",
        challenge: "TODO: Describe a challenge you faced and how you solved it."
      }
    }
  ] as Project[]
};
