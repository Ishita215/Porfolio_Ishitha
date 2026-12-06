import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5050;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/ishitha_portfolio';

app.use(cors());
app.use(express.json({ limit: '10kb' }));

// Mongoose Contact Message Schema
const messageSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  email: { type: String, required: true, trim: true, lowercase: true, maxlength: 254 },
  subject: { type: String, default: 'General Inquiry', trim: true, maxlength: 150 },
  message: { type: String, required: true, trim: true, maxlength: 5000 },
  createdAt: { type: Date, default: Date.now },
});

const MessageModel = mongoose.model('Message', messageSchema);

mongoose
  .connect(MONGODB_URI, {
    serverSelectionTimeoutMS: 10000,
    ...(MONGODB_URI.startsWith('mongodb+srv://') ? { authSource: 'admin' } : {}),
  })
  .then(() => {
    console.log('[MERN Server] Connected to MongoDB database successfully.');
  })
  .catch((err) => {
    console.error('[MERN Server] MongoDB connection failed:', err.message);
  });

// Profile Data
const PROFILE_DATA = {
  name: 'V Shree Ishitha',
  title: 'Full-Stack Developer & AI Trainer',
  subtitle: 'Computer Science Undergraduate · B.E. at Chandigarh University',
  contact: {
    email: 'vsishita215@gmail.com',
    phone: '+91 9390218260',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    location: 'Chandigarh, India · Open for Remote Worldwide',
  },
  summary:
    'Hi, I am a computer Science undergraduate with hands-on experience in software development, AI training, code review, data processing, and quality control. Skilled in working with structured data, checking information for accuracy, developing and integrating REST APIs, and collaborating across technical projects. Brings strong written and verbal communication, analytical problem-solving, attention to detail, and a thorough approach to completing work. Interested in applying a technical foundation and an ownership mindset to client account operations, documentation, data accuracy, and stakeholder coordination.',
  metrics: [
    { label: 'AI Engagement Boost', value: '+80%', sub: 'Invisible Technologies deployment' },
    { label: 'Full-Stack Applications', value: '2+', sub: 'ANONYTALK & CHATTRIX' },
    { label: 'Hackathon Finalist', value: '500+', sub: 'Technothon 2023 teams' },
    { label: 'Industry Certifications', value: '3', sub: 'Coursera & Infosys verified' },
  ],
};

// Experience Data
const EXPERIENCE_DATA = [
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

// Projects Data
const PROJECTS_DATA = [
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

// Skills Data
const SKILLS_DATA = {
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

// Leadership Data
const LEADERSHIP_DATA = [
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

// Education Data
const EDUCATION_DATA = [
  {
    institution: 'Chandigarh University',
    degree: 'B.E. In Computer Science',
    period: 'Aug 2023 – Jun 2027',
    description:
      'Pursuing Bachelor of Engineering with focused coursework in Algorithms, Database Systems, Computer Networks, and Cloud Computing.',
  },
  {
    institution: 'Kendriya Vidyalaya',
    degree: 'Senior Secondary – PCM with Computer Science',
    period: 'Apr 2021 – May 2023',
    description:
      'Completed secondary education with high academic achievement in Physics, Chemistry, Mathematics, and Computer Science.',
  },
];

// REST API Endpoints
app.get('/api/health', (_req, res) => {
  const mongoConnected = mongoose.connection.readyState === 1;
  res.json({
    status: mongoConnected ? 'online' : 'degraded',
    stack: 'MERN (MongoDB, Express.js, React, Node.js)',
    mongoConnected,
    timestamp: new Date().toISOString(),
  });
});

app.get('/api/profile', (_req, res) => {
  res.json({ success: true, data: PROFILE_DATA });
});

app.get('/api/experience', (_req, res) => {
  res.json({ success: true, data: EXPERIENCE_DATA });
});

app.get('/api/projects', (_req, res) => {
  res.json({ success: true, data: PROJECTS_DATA });
});

app.get('/api/skills', (_req, res) => {
  res.json({ success: true, data: SKILLS_DATA });
});

app.get('/api/leadership', (_req, res) => {
  res.json({ success: true, data: LEADERSHIP_DATA });
});

app.get('/api/education', (_req, res) => {
  res.json({ success: true, data: EDUCATION_DATA });
});

app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body ?? {};
    const cleanName = typeof name === 'string' ? name.trim() : '';
    const cleanEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
    const cleanSubject = typeof subject === 'string' ? subject.trim() : '';
    const cleanMessage = typeof message === 'string' ? message.trim() : '';

    if (!cleanName || !cleanEmail || !cleanMessage) {
      return res.status(400).json({
        success: false,
        error: 'Please provide name, email, and message.',
      });
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(cleanEmail)) {
      return res.status(400).json({
        success: false,
        error: 'Please provide a valid email address.',
      });
    }

    if (cleanName.length > 100 || cleanEmail.length > 254 || cleanSubject.length > 150 || cleanMessage.length > 5000) {
      return res.status(400).json({
        success: false,
        error: 'Please keep your name under 100 characters, subject under 150, and message under 5000.',
      });
    }

    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        success: false,
        error: 'Message storage is temporarily unavailable. Please try again later.',
      });
    }

    const newMessage = new MessageModel({
      name: cleanName,
      email: cleanEmail,
      subject: cleanSubject || 'General Inquiry',
      message: cleanMessage,
    });
    await newMessage.save();

    return res.status(201).json({
      success: true,
      message: `Thank you ${cleanName}! Your message has been sent to Ishitha successfully.`,
    });
  } catch (error: any) {
    console.error('[MERN Server] Error saving contact message:', error);
    return res.status(500).json({
      success: false,
      error: 'An internal error occurred while processing your message.',
    });
  }
});

// Serve frontend in production
const distPath = path.resolve(__dirname, '../dist');
app.use(express.static(distPath));

app.get('*', (_req, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

// Start Express Server
app.listen(PORT, () => {
  console.log(`[MERN Express Server] Running on http://localhost:${PORT}`);
});

export default app;
