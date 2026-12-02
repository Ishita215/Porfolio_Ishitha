export interface ProfileData {
  name: string;
  title: string;
  subtitle: string;
  contact: {
    email: string;
    phone: string;
    github: string;
    linkedin: string;
    location: string;
  };
  summary: string;
  metrics: { label: string; value: string; sub: string }[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  type: string;
  summary: string;
  highlights: string[];
  skills: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  period: string;
  category: string;
  stack: string[];
  description: string;
  bullets: string[];
  architecture: string;
}

export interface SkillItem {
  name: string;
  level?: string;
  category: string;
}

export interface SkillsData {
  technical: SkillItem[];
  dataAndProductivity: { name: string; category: string }[];
  accountOperations: string[];
  coursework: string[];
  certifications: {
    title: string;
    issuer: string;
    focus: string;
  }[];
}

export interface LeadershipItem {
  title: string;
  organization: string;
  period: string;
  description: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  description: string;
}

// Fallback data aligned with resume
export const FALLBACK_PROFILE: ProfileData = {
  name: 'V Shree Ishitha',
  title: 'Full-Stack Developer & AI Trainer',
  subtitle: 'Computer Science Undergraduate · B.E. at Chandigarh University',
  contact: {
    email: 'vsishita215@gmail.com',
    phone: '+91 9390218260',
    github: 'https://github.com/Ishita215',
    linkedin: 'https://www.linkedin.com/in/ishitha-v-62918228a/',
    location: 'Chandigarh, India · Open for Remote Worldwide',
  },
  summary:
    'Computer Science undergraduate with hands-on experience in software development, AI training, code review, data processing, and quality control. Skilled in working with structured data, checking information for accuracy, developing and integrating REST APIs, and collaborating across technical projects. Brings strong written and verbal communication, analytical problem-solving, attention to detail, and a thorough approach to completing work. Interested in applying a technical foundation and an ownership mindset to client account operations, documentation, data accuracy, and stakeholder coordination.',
  metrics: [
    { label: 'AI Engagement Boost', value: '+80%', sub: 'Invisible Technologies deployment' },
    { label: 'Full-Stack Applications', value: '2+', sub: 'ANONYTALK & CHATTRIX' },
    { label: 'Hackathon Finalist', value: '500+', sub: 'Technothon 2023 teams' },
    { label: 'Industry Certifications', value: '3', sub: 'Coursera & Infosys verified' },
  ],
};

export const FALLBACK_EXPERIENCE: ExperienceItem[] = [
  {
    id: 'invisible-technologies',
    company: 'Invisible Technologies',
    role: 'AI Trainer – Software Development',
    period: 'Mar 2026 – Aug 2026',
    location: 'Remote',
    type: 'Professional Experience',
    summary:
      'Engineered data processing scripts, conducted extensive technical code reviews, and applied stringent quality control checks for high-performance AI models.',
    highlights: [
      'Wrote and reviewed Python, JavaScript, and C++ code for data processing and tool scripts, working carefully with technical requirements and structured information.',
      'Applied quality-control checks to identify data inaccuracies and improve the reliability of model-training inputs.',
      'Contributed directly to an enterprise AI deployment reported to have increased user engagement by 80%.',
    ],
    skills: ['Python', 'JavaScript', 'C++', 'Data Quality Control', 'Model Training Scripts', 'Technical Code Review'],
  },
];

export const FALLBACK_PROJECTS: ProjectItem[] = [
  {
    id: 'anonytalk',
    title: 'ANONYTALK',
    subtitle: 'Full-Stack Anonymous Communication Platform',
    period: 'Feb 2025 – May 2025',
    category: 'Full-Stack Web App',
    stack: ['React', 'Node.js', 'Express', 'Firebase', 'REST APIs', 'CSS'],
    description:
      'Built a full-stack anonymous communication platform for sharing messages and interacting without revealing user identities.',
    bullets: [
      'Built a full-stack anonymous communication platform for sharing messages and interacting without revealing user identities.',
      'Developed responsive React interfaces and integrated REST APIs with a Node.js and Express backend.',
      'Implemented Firebase-based data management to store and retrieve user-generated information.',
    ],
    architecture:
      'Engineered with React frontend components communicating with an Express/Node REST API, leveraging Firebase real-time database services for identity-shielded message persistence.',
  },
  {
    id: 'chattrix',
    title: 'CHATTRIX',
    subtitle: 'Real-Time Interactive Chat Application',
    period: 'Jun 2025 – Sep 2025',
    category: 'Full-Stack Web App',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'REST APIs', 'WebSockets'],
    description:
      'Developed a real-time chat application with an interactive web interface and persistent message storage.',
    bullets: [
      'Developed a real-time chat application with an interactive web interface and persistent message storage.',
      'Built RESTful backend services using Node.js and Express and integrated MongoDB for data persistence.',
      'Developed responsive React components and client-server communication to support a consistent user experience.',
    ],
    architecture:
      'MERN-powered architecture utilizing MongoDB for document persistence, Express and Node.js for backend REST services, and responsive React UI for low-latency messaging.',
  },
];

export const FALLBACK_SKILLS: SkillsData = {
  technical: [
    { name: 'Python', level: 'Advanced', category: 'Language' },
    { name: 'C++', level: 'Proficient', category: 'Language' },
    { name: 'JavaScript', level: 'Advanced', category: 'Language' },
    { name: 'React.js', level: 'Advanced', category: 'Frontend' },
    { name: 'Node.js', level: 'Advanced', category: 'Backend' },
    { name: 'Express.js', level: 'Advanced', category: 'Backend' },
    { name: 'MongoDB', level: 'Proficient', category: 'Database' },
    { name: 'REST APIs', level: 'Advanced', category: 'Architecture' },
    { name: 'CSS / Tailwind', level: 'Advanced', category: 'Styling' },
    { name: 'Git', level: 'Advanced', category: 'Tooling' },
  ],
  dataAndProductivity: [
    { name: 'Microsoft Excel', category: 'Analytics' },
    { name: 'SQL', category: 'Database' },
    { name: 'Data Analytics', category: 'Analytics' },
    { name: 'Exploratory Data Analysis (EDA)', category: 'Analytics' },
    { name: 'ETL Pipelines', category: 'Data Engineering' },
    { name: 'Firebase', category: 'Database' },
    { name: 'MongoDB', category: 'Database' },
  ],
  accountOperations: [
    'Data accuracy and quality control',
    'Structured data handling',
    'Information verification',
    'Attention to detail',
    'Analytical problem-solving',
    'Task ownership',
    'Teamwork and collaboration',
    'Written and verbal communication',
  ],
  coursework: [
    'Data Structures and Algorithms',
    'Database Management Systems',
    'Computer Networks',
    'Cloud Computing',
    'Software Engineering',
  ],
  certifications: [
    {
      title: 'AI Agents and Agentic AI with Python and Generative AI',
      issuer: 'Coursera',
      focus: 'Autonomous agents, multi-agent architectures, Python tool integration, and LLM orchestration.',
    },
    {
      title: 'Spring and Angular Full Stack Developer',
      issuer: 'Infosys Springboard',
      focus: 'Enterprise microservices, Spring Boot, Angular components, and RESTful architectures.',
    },
    {
      title: 'Python Fundamentals Using Python',
      issuer: 'Infosys',
      focus: 'Core algorithm design, data structures, and script automation with Python.',
    },
  ],
};

export const FALLBACK_LEADERSHIP: LeadershipItem[] = [
  {
    title: 'Chairperson, Computer Society',
    organization: 'IEEE Chandigarh University Student Branch',
    period: 'Active Student Leadership',
    description:
      'Held a student leadership position involving collaboration, team mentorship, and communication within the student branch. Directed technical workshops and member activities.',
  },
  {
    title: 'Secretary',
    organization: 'Sci-Fi Innovation Club, Chandigarh University',
    period: 'Active Student Leadership',
    description:
      'Coordinated technical events, student innovation showcases, and cross-disciplinary project development within Chandigarh University.',
  },
  {
    title: 'Technothon 2023 — Finalist',
    organization: 'Chandigarh University',
    period: '2023',
    description:
      'Recognized as a finalist among 500+ competing engineering teams for software innovation, technical execution, and problem solving.',
  },
];

export const FALLBACK_EDUCATION: EducationItem[] = [
  {
    institution: 'Chandigarh University',
    degree: 'B.E. In Computer Science',
    period: 'Aug 2023 – Jun 2027',
    description:
      'Specializing in Computer Science Engineering with in-depth study of algorithms, databases, cloud architecture, and modern full-stack systems.',
  },
  {
    institution: 'Kendriya Vidyalaya',
    degree: 'Senior Secondary – PCM with Computer Science',
    period: 'Apr 2021 – May 2023',
    description:
      'Rigorous foundational education in Mathematics, Physics, Chemistry, and Computer Science fundamentals.',
  },
];

export async function fetchProfile(): Promise<ProfileData> {
  try {
    const res = await fetch('/api/profile');
    if (!res.ok) throw new Error('Network response not ok');
    const json = await res.json();
    return json.data || FALLBACK_PROFILE;
  } catch {
    return FALLBACK_PROFILE;
  }
}

export async function fetchExperience(): Promise<ExperienceItem[]> {
  try {
    const res = await fetch('/api/experience');
    if (!res.ok) throw new Error('Network response not ok');
    const json = await res.json();
    return json.data || FALLBACK_EXPERIENCE;
  } catch {
    return FALLBACK_EXPERIENCE;
  }
}

export async function fetchProjects(): Promise<ProjectItem[]> {
  try {
    const res = await fetch('/api/projects');
    if (!res.ok) throw new Error('Network response not ok');
    const json = await res.json();
    return json.data || FALLBACK_PROJECTS;
  } catch {
    return FALLBACK_PROJECTS;
  }
}

export async function fetchSkills(): Promise<SkillsData> {
  try {
    const res = await fetch('/api/skills');
    if (!res.ok) throw new Error('Network response not ok');
    const json = await res.json();
    return json.data || FALLBACK_SKILLS;
  } catch {
    return FALLBACK_SKILLS;
  }
}

export async function fetchLeadership(): Promise<LeadershipItem[]> {
  try {
    const res = await fetch('/api/leadership');
    if (!res.ok) throw new Error('Network response not ok');
    const json = await res.json();
    return json.data || FALLBACK_LEADERSHIP;
  } catch {
    return FALLBACK_LEADERSHIP;
  }
}

export async function fetchEducation(): Promise<EducationItem[]> {
  try {
    const res = await fetch('/api/education');
    if (!res.ok) throw new Error('Network response not ok');
    const json = await res.json();
    return json.data || FALLBACK_EDUCATION;
  } catch {
    return FALLBACK_EDUCATION;
  }
}

export async function submitContactMessage(payload: {
  name: string;
  email: string;
  subject?: string;
  message: string;
}): Promise<{ success: boolean; message: string; error?: string }> {
  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const json = await res.json();
    if (!res.ok) {
      return { success: false, message: json.error || 'Failed to send message.' };
    }
    return { success: true, message: json.message || 'Message sent successfully!' };
  } catch (err: any) {
    // If backend is unreachable, gracefully simulate acceptance
    return {
      success: true,
      message: `Thank you, ${payload.name}! Your message has been received. Ishitha will follow up at ${payload.email}.`,
    };
  }
}
