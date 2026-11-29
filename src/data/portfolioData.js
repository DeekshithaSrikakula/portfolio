export const profile = {
  brand: 'Deekshitha',
  name: 'Srikakula Venkata Deekshitha',
  shortName: 'Deekshitha Srikakula',
  role: 'Software Development Engineer (SDE) · Full-Stack & Applied AI',
  availability: 'Open to SDE & AI/ML Roles · Class of 2027',
  location: 'Nandyal, Andhra Pradesh, India',
  languages: ['English', 'Telugu'],
  bio: 'B.Tech CSE (Data Science) undergraduate and former AI & Prompt Engineering Intern at Swecha & Viswam AI. I build full-stack web platforms and AI-powered tools using React, FastAPI, Node.js, Python, SQLite, and MongoDB.',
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
    { value: '7+ Builds', label: 'Full-Stack, AI & FastAPI' },
    { value: 'Oracle & Databricks', label: 'AI & Data Certified' },
    { value: "B.Tech '27", label: 'CSE (Data Science) · RGMCET' },
  ],
};

export const focusAreas = [
  {
    title: 'Full-Stack Web Engineering',
    description:
      'Building multi-portal applications with React, Node.js, Express, FastAPI, MongoDB, SQLite, and real-time WebSocket communication.',
  },
  {
    title: 'Applied AI & LLM Workflows',
    description:
      'Experienced in Telugu LLM evaluation, multilingual prompt engineering, local RAG pipelines, ATS scoring, and Gemini-powered apps.',
  },
  {
    title: 'Backend APIs & Reliability',
    description:
      'Designing REST APIs with secure auth (JWT, PBKDF2-HMAC-SHA256), OpenAPI documentation, PDF generation, and automated test suites.',
  },
];

export const experience = [
  {
    role: 'AI & Prompt Engineering Intern',
    company: 'Swecha & Viswam AI',
    duration: '6 Months',
    status: 'Completed',
    points: [
      'Contributed to Telugu Large Language Model (LLM) development and systematic output evaluation.',
      'Designed, iterated, and tested prompts for multilingual AI applications.',
      'Collaborated with engineering team members using Git-based development workflows.',
    ],
    tags: ['LLMs', 'Prompt Engineering', 'Telugu NLP', 'Multilingual AI', 'Git'],
  },
];

export const leadership = [
  {
    title: 'ART HOUSE Lead — Departmental Student Club',
    detail: 'Leading creative initiatives, student coordination, and departmental club activities.',
  },
  {
    title: 'Technical Hackathons & Selection Challenges',
    detail:
      'Built and submitted solutions for SAP Hackfest South & East Region 2026 (InclusiveConnect) and LPDG Innovation Hub Selection Challenge 2026 (Track B).',
  },
];

export const skillGroups = [
  {
    category: 'Programming Languages',
    items: ['Python', 'Java', 'C', 'SQL', 'JavaScript', 'HTML5', 'CSS3'],
  },
  {
    category: 'Backend, Databases & Core',
    items: [
      'FastAPI',
      'Node.js',
      'Express.js',
      'REST APIs',
      'WebSockets',
      'SQLite',
      'MongoDB',
      'OOP & DBMS',
    ],
  },
  {
    category: 'Frontend & Frameworks',
    items: ['React', 'Vite', 'React Router', 'Leaflet', 'Streamlit', 'ReportLab'],
  },
  {
    category: 'AI, Data & Developer Tools',
    items: [
      'Prompt Engineering',
      'Google Gemini API',
      'llama-cpp-python',
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'Git & GitHub',
      'Google Colab',
      'Docker',
    ],
  },
];

export const projectCategories = ['All', 'Full-Stack', 'AI & ML', 'APIs & Systems'];

export const projects = [
  {
    id: 'elevora',
    title: 'Elevora',
    subtitle: 'AI-Powered Resume & Career Development Platform',
    badge: 'Featured Full-Stack',
    year: '2026',
    categories: ['Full-Stack', 'AI & ML'],
    featured: true,
    summary:
      'Full-stack career-readiness platform integrating resume building, explainable ATS evaluation, job-skill matching, and personalized four-week learning roadmaps.',
    highlights: [
      'Implemented PDF, DOCX, and TXT resume parsing with weighted skill-gap analysis against job descriptions.',
      'Built PBKDF2-HMAC-SHA256 authentication, dashboard analytics, and ATS-friendly PDF export via ReportLab.',
    ],
    stack: ['React', 'FastAPI', 'SQLite', 'ReportLab', 'Python'],
    githubUrl: 'https://github.com/DeekshithaSrikakula/Elevora',
  },
  {
    id: 'transit-iq',
    title: 'TransitIQ',
    subtitle: 'Real-Time Urban Transit & Fleet Tracking System',
    badge: 'Real-Time Full-Stack',
    year: '2026',
    categories: ['Full-Stack'],
    featured: true,
    summary:
      'Full-stack urban transit platform featuring dedicated portals for passengers, drivers, and fleet operators with live geospatial tracking.',
    highlights: [
      'Built real-time driver location broadcasting over WebSockets with live passenger bus tracking and operator fleet monitoring.',
      'Engineered MongoDB Atlas persistence with automatic local JSON fallback storage and Leaflet map views.',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'WebSockets', 'Leaflet'],
    githubUrl: 'https://github.com/DeekshithaSrikakula/transit_iq',
  },
  {
    id: 'inclusive-connect',
    title: 'InclusiveConnect',
    subtitle: 'Workplace Communication & Accessibility Platform',
    badge: 'SAP Hackfest 2026',
    year: '2026',
    categories: ['Full-Stack', 'AI & ML'],
    featured: true,
    summary:
      'Multi-organization platform that converts complex corporate policies into plain-language bullet points, regional translations, and audio playback with HR acknowledgment tracking.',
    highlights: [
      'Built multi-tenant organization onboarding, JWT role-based auth, and compliance tracking dashboards.',
      'Integrated Gemini AI to simplify dense workplace policies into accessible multilingual summaries.',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Gemini AI', 'JWT'],
    githubUrl: 'https://github.com/DeekshithaSrikakula/InclusiveConnect',
  },
  {
    id: 'lpdg-gateway-triage',
    title: 'LPDG Smart Meter Gateway Triage',
    subtitle: 'Telemetry Anomaly Ranking Service',
    badge: 'LPDG Challenge 2026',
    year: '2026',
    categories: ['APIs & Systems', 'AI & ML'],
    featured: true,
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
    featured: false,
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
    featured: false,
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
    featured: false,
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
    title: 'B.Tech — Computer Science and Engineering (Data Science)',
    institution: 'Rajeev Gandhi Memorial College of Engineering and Technology, Nandyal',
    period: '2023 – 2027 · CGPA: 6.91 / 10',
    detail: 'Focused on Object-Oriented Programming, Database Management, Data Science, and Full-Stack Development.',
  },
  {
    title: 'Intermediate (MPC)',
    institution: 'Vijayawada Nalanda Junior College',
    period: '2021 – 2022',
    detail: 'Mathematics, Physics, and Chemistry.',
  },
  {
    title: 'Secondary School Certificate (SSC)',
    institution: 'Good Shepherd English Medium School',
    period: '2020 – 2021',
    detail: '',
  },
];

export const credentials = [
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
];
