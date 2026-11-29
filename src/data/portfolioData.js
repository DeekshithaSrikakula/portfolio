export const profile = {
  brand: 'Deekshitha',
  name: 'Srikakula Venkata Deekshitha',
  shortName: 'Deekshitha Srikakula',
  role: 'B.Tech CSE (Data Science) · Aspiring Software Development Engineer',
  availability: 'Seeking Software Development Engineer Opportunities · 2023–2027',
  location: 'Nandyal',
  bio: 'B.Tech student in Computer Science and Engineering (Data Science) and former AI & Prompt Engineering Intern at Swecha & Viswam AI. I build full-stack web platforms, FastAPI microservices, and AI-powered applications.',
  photo: '/profile.jpg',
  email: 'deekshithasrikakula12@gmail.com',
  phone: '+91 8106568458',
  links: {
    github: 'https://github.com/DeekshithaSrikakula',
    linkedin: 'https://www.linkedin.com/in/deekshithasrikakula',
    // Drop your PDF into public/resume.pdf and set '/resume.pdf' below to enable the button:
    resume: '',
  },
  highlights: [
    { value: '6 Months', label: 'AI Intern · Swecha & Viswam AI' },
    { value: '7 Projects', label: 'Full-Stack, AI & FastAPI' },
    { value: '4 Certifications', label: 'Oracle, Databricks & Kaggle' },
    { value: '6.91 / 10', label: 'B.Tech CSE (Data Science) CGPA' },
  ],
};

export const focusAreas = [
  {
    title: 'Frontend & Full-Stack Web',
    description:
      'Building responsive user interfaces and multi-portal web applications with React, HTML, CSS, and JavaScript.',
  },
  {
    title: 'Backend APIs & Databases',
    description:
      'Developing REST APIs and real-time services using FastAPI, Node.js, Express.js, WebSockets, SQLite, and MongoDB.',
  },
  {
    title: 'Applied AI & Problem-Solving',
    description:
      'Applying Python, Java, C, SQL, OOP, DBMS, RAG workflows, and prompt engineering to practical software and multilingual LLM tasks.',
  },
];

export const experience = [
  {
    role: 'AI & Prompt Engineering Intern',
    company: 'Swecha & Viswam AI',
    duration: '6 Months',
    status: 'Completed',
    points: [
      'Contributed to Telugu Large Language Model development and evaluation.',
      'Designed and tested prompts for multilingual AI applications.',
      'Collaborated with team members through Git-based development workflows.',
    ],
    tags: ['Telugu LLM', 'Prompt Engineering', 'Multilingual AI', 'Git'],
  },
];

export const leadership = [
  {
    title: 'ART HOUSE Lead',
    detail: 'Serving as ART HOUSE Lead of the departmental student club.',
  },
  {
    title: 'Hackathons & Collaborative Development',
    detail: 'Participated in technical hackathons and collaborative development activities.',
  },
];

export const skillGroups = [
  {
    category: 'Programming Languages',
    items: ['Python', 'Java', 'C', 'SQL'],
  },
  {
    category: 'Backend Technologies',
    items: ['FastAPI', 'Node.js', 'Express.js', 'REST APIs'],
  },
  {
    category: 'Frontend Technologies',
    items: ['React', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    category: 'Databases',
    items: ['SQLite', 'MongoDB'],
  },
  {
    category: 'Tools',
    items: ['Git', 'GitHub', 'VS Code', 'Google Colab'],
  },
  {
    category: 'Core Concepts',
    items: ['Object-Oriented Programming', 'Database Management', 'Problem-Solving'],
  },
];

export const projectCategories = ['All', 'Full-Stack', 'AI & ML', 'APIs & Systems'];

export const projects = [
  {
    id: 'elevora',
    title: 'ELEVORA',
    subtitle: 'AI-Powered Resume and Career Development Platform',
    badge: 'Full-Stack · AI',
    year: '2026',
    categories: ['Full-Stack', 'AI & ML'],
    summary:
      'Developed a full-stack career-readiness platform using React, FastAPI and SQLite, integrating resume building, ATS evaluation, job-skill matching and personalized learning roadmaps.',
    highlights: [
      'Implemented PDF, DOCX and TXT resume parsing, explainable ATS scoring, weighted skill-gap analysis against job descriptions and four-week learning plans.',
      'Implemented PBKDF2-HMAC-SHA256 password hashing, dashboard analytics and ATS-friendly PDF generation using ReportLab.',
    ],
    stack: ['React', 'FastAPI', 'SQLite', 'ReportLab'],
    githubUrl: 'https://github.com/DeekshithaSrikakula/Elevora',
  },
  {
    id: 'transit-iq',
    title: 'TRANSITIQ',
    subtitle: 'Real-Time Urban Transit and Fleet Tracking System',
    badge: 'Full-Stack · Real-Time',
    year: '2026',
    categories: ['Full-Stack'],
    summary:
      'Developed a full-stack transit platform using React, Node.js, Express and MongoDB, with separate portals for passengers, drivers and operators.',
    highlights: [
      'Implemented real-time driver location broadcasting using WebSockets, passenger bus tracking and operator fleet monitoring, with MongoDB Atlas and local JSON fallback storage.',
    ],
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'WebSockets', 'Leaflet'],
    githubUrl: 'https://github.com/DeekshithaSrikakula/transit_iq',
  },
  {
    id: 'inclusive-connect',
    title: 'InclusiveConnect',
    subtitle: 'Workplace Communication & Accessibility Platform',
    badge: 'SAP Hackfest 2026',
    year: '2026',
    categories: ['Full-Stack', 'AI & ML'],
    summary:
      'Multi-organization platform that converts complex corporate policies into plain-language bullet points, regional translations, and audio playback with HR acknowledgment tracking.',
    highlights: [
      'Built multi-tenant organization onboarding, JWT role-based auth, and compliance tracking dashboards.',
      'Integrated Gemini AI to simplify dense workplace policies into accessible multilingual summaries.',
    ],
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Gemini AI', 'JWT'],
    githubUrl: 'https://github.com/DeekshithaSrikakula/InclusiveConnect',
  },
  {
    id: 'lpdg-gateway-triage',
    title: 'LPDG Smart Meter Gateway Triage',
    subtitle: 'Telemetry Anomaly Ranking Service',
    badge: 'LPDG Challenge 2026',
    year: '2026',
    categories: ['APIs & Systems', 'AI & ML'],
    summary:
      'Production-ready FastAPI service prioritizing up to 15 weekly field engineering dispatches across ~320 radio telemetry gateways to prevent unread meter losses.',
    highlights: [
      'Separated pluggable ranking logic from the REST service layer with full OpenAPI / Swagger documentation.',
      'Verified through unit, API contract, input validation, regression, and E2E integration tests.',
    ],
    stack: ['Python', 'FastAPI', 'Pydantic', 'OpenAPI', 'Pytest'],
    githubUrl: 'https://github.com/DeekshithaSrikakula/LPDG-Innovation-Challenge-2026',
    demoUrl: 'https://drive.google.com/file/d/1ULQ1VtybiqGk240grDYlGRacfi1vHlDL/view?usp=drive_link',
    demoLabel: 'Walkthrough',
  },
  {
    id: 'resumeforge-ai',
    title: 'ResumeForge AI Pro',
    subtitle: 'Twin-Pane Resume Studio & ATS Optimizer',
    badge: 'Python & Streamlit',
    year: '2026',
    categories: ['AI & ML', 'Full-Stack'],
    summary:
      'Overleaf-inspired multilingual resume editor featuring a live HTML/LaTeX preview studio, guided AI assistant, and ATS keyword density auditing.',
    highlights: [
      'Built real-time completeness scoring, action-verb auditing, and instant template switching.',
      'Configured with Docker support, automated tests, Ruff linting, and CI pipelines.',
    ],
    stack: ['Python', 'Streamlit', 'Docker', 'LaTeX', 'CI/CD'],
    githubUrl: 'https://github.com/DeekshithaSrikakula/resumeforge-ai',
  },
  {
    id: 'lightweight-rag',
    title: 'Lightweight RAG Engine',
    subtitle: 'Local-First Document Q&A Pipeline',
    badge: 'Dockerized RAG',
    year: '2026',
    categories: ['AI & ML', 'APIs & Systems'],
    summary:
      'Containerized Retrieval-Augmented Generation service that extracts structured text from PDFs and runs local LLM inference without external cloud lock-in.',
    highlights: [
      'Combined PyMuPDF4LLM document parsing with llama-cpp-python and Hugging Face model loading.',
      'Exposed async FastAPI + Uvicorn endpoints orchestrated via Docker Compose.',
    ],
    stack: ['Python', 'FastAPI', 'llama-cpp-python', 'PyMuPDF4LLM', 'Docker'],
    githubUrl: 'https://github.com/DeekshithaSrikakula/lightweight-rag',
  },
  {
    id: 'civic-pulse',
    title: 'CivicPulse',
    subtitle: 'Civic Issue Reporting & Tracking Portal',
    badge: 'Web Application',
    year: '2026',
    categories: ['Full-Stack', 'APIs & Systems'],
    summary:
      'Multi-page civic engagement app enabling citizens to submit, categorize, and track local infrastructure issues backed by database storage and test coverage.',
    highlights: [
      'Designed modular multi-page Python/Streamlit views with structured utility and database layers.',
      'Included automated test suites, architecture specs, and user documentation.',
    ],
    stack: ['Python', 'Streamlit', 'SQLite', 'Pytest'],
    githubUrl: 'https://github.com/DeekshithaSrikakula/civic_pulse',
  },
];

export const education = [
  {
    title: 'B.Tech – Computer Science and Engineering (Data Science)',
    institution: 'Rajeev Gandhi Memorial College of Engineering and Technology, Nandyal',
    period: '2023–2027 · CGPA: 6.91/10',
    detail: '',
  },
];

export const credentials = [
  {
    title: 'Python for Data Science',
    issuer: 'Kaggle',
    period: 'Certification',
  },
  {
    title: 'Pandas for Data Analysis',
    issuer: 'Kaggle',
    period: 'Certification',
  },
  {
    title: 'Oracle Cloud Infrastructure AI Foundations Associate',
    issuer: 'Oracle',
    period: 'Certification',
  },
  {
    title: 'Databricks Fundamentals',
    issuer: 'Databricks',
    period: 'Certification',
  },
];
