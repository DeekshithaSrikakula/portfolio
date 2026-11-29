export const profile = {
  brand: 'Deekshitha',
  name: 'Srikakula Venkata Deekshitha',
  shortName: 'Deekshitha Srikakula',
  role: 'B.Tech CSE (Data Science) · Aspiring Software Development Engineer',
  availability: 'Seeking Software Development Engineer Opportunities · 2023–2027',
  location: 'Nandyal',
  bio: 'B.Tech student in Computer Science and Engineering (Data Science) with foundational knowledge of Python, Java, SQL, and web technologies. Interested in software development and problem-solving, eager to apply technical skills to practical projects and grow as a Software Development Engineer.',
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
    { value: '2 Projects', label: 'Elevora & TransitIQ' },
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
    title: 'AI Workflows & Problem-Solving',
    description:
      'Applying Python, Java, C, SQL, OOP, DBMS, and prompt engineering to practical software and multilingual LLM tasks.',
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

export const projects = [
  {
    id: 'elevora',
    title: 'ELEVORA',
    subtitle: 'AI-Powered Resume and Career Development Platform',
    badge: 'Full-Stack · AI',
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
    summary:
      'Developed a full-stack transit platform using React, Node.js, Express and MongoDB, with separate portals for passengers, drivers and operators.',
    highlights: [
      'Implemented real-time driver location broadcasting using WebSockets, passenger bus tracking and operator fleet monitoring, with MongoDB Atlas and local JSON fallback storage.',
    ],
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'WebSockets'],
    githubUrl: 'https://github.com/DeekshithaSrikakula/transit_iq',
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
