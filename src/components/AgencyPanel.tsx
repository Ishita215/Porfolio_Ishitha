import { useEffect, useState } from 'react';
import type { NavSection } from './Navbar';
import type { PillIntent } from './Hero';

export type PanelTopic =
  | NavSection
  | PillIntent
  | 'about'
  | 'experience'
  | 'projects'
  | 'skills'
  | 'leadership'
  | 'certifications'
  | 'education'
  | 'contact'
  | 'labs'
  | 'studio'
  | 'openings'
  | 'shop'
  | 'pitch'
  | 'careers'
  | 'hello'
  | 'operate'
  | null;

interface AgencyPanelProps {
  topic: PanelTopic;
  onClose: () => void;
}

const CONTACT_EMAIL = 'vsishita215@gmail.com';
const CONTACT_PHONE = '+91 9390218260';

const TOPIC_COPY: Record<
  Exclude<PanelTopic, null>,
  {
    title: string;
    lead: string;
    items?: { label: string; detail: string; link?: string }[];
    formPrompt?: string;
    submitLabel?: string;
  }
> = {
  about: {
    title: 'About V Shree Ishitha',
    lead: 'Computer Science undergraduate with hands-on experience in software development, AI training, code review, data processing, and quality control. Skilled in working with structured data, checking information for accuracy, developing and integrating REST APIs, and collaborating across technical projects.',
    items: [
      {
        label: 'Chandigarh University — B.E. in Computer Science',
        detail: 'Aug 2023 – Jun 2027 · Specializing in software engineering, cloud computing, algorithms, and database systems.',
      },
      {
        label: 'Kendriya Vidyalaya — Senior Secondary',
        detail: 'Apr 2021 – May 2023 · PCM with Computer Science foundation.',
      },
      {
        label: 'Mindset & Professional Focus',
        detail: 'Interested in applying a technical foundation and an ownership mindset to client account operations, documentation, data accuracy, and stakeholder coordination.',
      },
      {
        label: 'Key Strengths',
        detail: 'Brings strong written and verbal communication, analytical problem-solving, attention to detail, and a thorough approach to completing work.',
      },
    ],
  },
  experience: {
    title: 'Professional Experience',
    lead: 'Experience spanning software development, artificial intelligence training, rigorous code review, and quality control for high-impact deployments.',
    items: [
      {
        label: 'Invisible Technologies — AI Trainer (Software Development)',
        detail: 'Mar 2026 – Aug 2026 · Remote · Software Development & Model Optimization',
      },
      {
        label: 'Code Review & Data Processing Scripts',
        detail: 'Wrote and reviewed Python, JavaScript, and C++ code for data processing and tool scripts, working carefully with technical requirements and structured information.',
      },
      {
        label: 'Quality Control & Accuracy Validation',
        detail: 'Applied quality-control checks to identify data inaccuracies and improve the reliability of model-training inputs.',
      },
      {
        label: 'Key Achievement: +80% User Engagement',
        detail: 'Contributed directly to an AI deployment reported to have increased user engagement by 80%.',
      },
    ],
  },
  projects: {
    title: 'Featured Projects',
    lead: 'Full-stack web applications built with modern frontend frameworks, secure REST APIs, and scalable database integrations.',
    items: [
      {
        label: 'ANONYTALK — Anonymous Communication Platform',
        detail: 'Feb 2025 – May 2025 · React, Node.js, Express, Firebase',
      },
      {
        label: 'ANONYTALK — Architecture & Key Highlights',
        detail: 'Built a full-stack anonymous communication platform for sharing messages and interacting without revealing user identities. Developed responsive React interfaces, integrated REST APIs with Node.js & Express, and implemented Firebase data management for user-generated content.',
      },
      {
        label: 'CHATTRIX — Real-Time Chat Application',
        detail: 'Jun 2025 – Sep 2025 · React, Node.js, Express, MongoDB',
      },
      {
        label: 'CHATTRIX — Architecture & Key Highlights',
        detail: 'Developed a real-time chat application with an interactive web interface and persistent message storage. Built RESTful backend services using Node.js & Express, integrated MongoDB for data persistence, and developed responsive React components for seamless client-server communication.',
      },
    ],
  },
  skills: {
    title: 'Skills & Technical Competencies',
    lead: 'A versatile technical skillset combining full-stack software development, data pipelines, database architectures, and operational accuracy.',
    items: [
      {
        label: 'Technical Understanding & Languages',
        detail: 'Python, C++, JavaScript, React.js, Node.js, REST APIs, CSS, Git',
      },
      {
        label: 'Data and Productivity',
        detail: 'Microsoft Excel, SQL, Data Analytics, Exploratory Data Analysis (EDA), ETL Pipelines, Firebase, MongoDB',
      },
      {
        label: 'Account Operations-Relevant Skills',
        detail: 'Data accuracy and quality control, structured data handling, information verification, attention to detail, analytical problem-solving, task ownership, teamwork, written and verbal communication',
      },
      {
        label: 'Relevant Coursework',
        detail: 'Data Structures and Algorithms, Database Management Systems (DBMS), Computer Networks, Cloud Computing, Software Engineering',
      },
    ],
  },
  leadership: {
    title: 'Leadership & Achievements',
    lead: 'Proven leadership in university technology chapters, student branch operations, and nationwide hackathons.',
    items: [
      {
        label: 'Chairperson — Computer Society (IEEE Chandigarh University)',
        detail: 'Held a student leadership position involving cross-functional collaboration, team leadership, and communication within the IEEE student branch.',
      },
      {
        label: 'Secretary — Sci-Fi Innovation Club',
        detail: 'Chandigarh University · Led club operations, technical workshops, and student innovation events.',
      },
      {
        label: 'Technothon 2023 — Finalist',
        detail: 'Recognized as a finalist among 500+ participating teams for technical innovation and engineering problem-solving.',
      },
      {
        label: 'Industry Certifications',
        detail: 'AI Agents and Agentic AI with Python & Generative AI (Coursera) · Spring & Angular Full Stack Developer (Infosys Springboard) · Python Fundamentals Using Python (Infosys)',
      },
    ],
  },
  certifications: {
    title: 'Professional Certifications',
    lead: 'Formal certifications verifying expertise in artificial intelligence, full-stack systems, and core programming.',
    items: [
      {
        label: 'AI Agents and Agentic AI with Python and Generative AI',
        detail: 'Coursera · Mastery of agentic architectures, tool use, Python orchestration, and generative AI systems.',
      },
      {
        label: 'Spring and Angular Full Stack Developer',
        detail: 'Infosys Springboard · Enterprise architecture, microservices, Angular frontend, and Spring framework.',
      },
      {
        label: 'Python Fundamentals Using Python',
        detail: 'Infosys · Advanced Python programming, data structures, and script automation.',
      },
    ],
  },
  education: {
    title: 'Education',
    lead: 'Academic background and coursework in Computer Science Engineering.',
    items: [
      {
        label: 'Chandigarh University — B.E. in Computer Science',
        detail: 'Aug 2023 – Jun 2027 · Core coursework: DSA, DBMS, Computer Networks, Cloud Computing, Software Engineering.',
      },
      {
        label: 'Kendriya Vidyalaya — Senior Secondary',
        detail: 'Apr 2021 – May 2023 · PCM with Computer Science.',
      },
    ],
  },
  contact: {
    title: 'Get in Touch',
    lead: 'Looking for a dedicated software developer, AI trainer, or operations specialist? Send a message below or contact Ishitha directly.',
    items: [
      {
        label: 'Direct Email',
        detail: 'vsishita215@gmail.com',
      },
      {
        label: 'Phone Contact',
        detail: '+91 9390218260',
      },
      {
        label: 'Professional Profiles',
        detail: 'GitHub · LinkedIn · Portfolio',
      },
    ],
    formPrompt: 'Your message, opportunity, or collaboration idea...',
    submitLabel: 'Send message',
  },
  // Legacy & Alias mappings to preserve compatibility with existing routes/pills
  pitch: {
    title: 'Project Collaboration & Ideas',
    lead: 'Have a project, web application, or AI initiative you want to build or collaborate on? Share the details below.',
    formPrompt: 'Brief overview of your project, technical needs, and timeline.',
    submitLabel: 'Send proposal',
  },
  careers: {
    title: 'Career & Internship Opportunities',
    lead: 'Open to software engineering, full-stack development, AI training, and client account operations roles.',
    formPrompt: 'Share the role details, team, or opportunity.',
    submitLabel: 'Share opportunity',
  },
  hello: {
    title: 'Send a Brief Hello',
    lead: 'Have a quick question, comment, or want to connect? Drop a line below.',
    formPrompt: 'Your message for Ishitha.',
    submitLabel: 'Send hello',
  },
  operate: {
    title: 'How I Work & Deliver',
    lead: 'Every project is executed with technical rigor, strict quality control, and proactive communication.',
    items: [
      {
        label: '01. Requirements & Structured Data Analysis',
        detail: 'Deep-dive into technical requirements, verifying edge cases and schema constraints upfront.',
      },
      {
        label: '02. Clean Implementation & Quality Checks',
        detail: 'Building maintainable code, RESTful APIs, and responsive interfaces with systematic testing.',
      },
      {
        label: '03. Ownership & Collaborative Delivery',
        detail: 'Clear documentation, stakeholder coordination, and continuous iteration to ensure high impact.',
      },
    ],
  },
  labs: {
    title: 'AI & Research Labs',
    lead: 'Explorations in agentic AI frameworks, automated data processing pipelines, and modern web applications.',
    items: [
      {
        label: 'Agentic AI & Generative Workflows',
        detail: 'Building autonomous multi-agent pipelines with Python and Generative AI frameworks.',
      },
      {
        label: 'Data Processing & Tool Scripting',
        detail: 'Automated data cleaning and validation scripts in Python, JavaScript, and C++.',
      },
      {
        label: 'Modern Full-Stack Interfaces',
        detail: 'Reactive user interfaces integrated with real-time backends and persistent databases.',
      },
    ],
  },
  studio: {
    title: 'Full-Stack Studio',
    lead: 'Engineering responsive web applications with clean architecture, REST APIs, and database persistence.',
    items: [
      {
        label: 'ANONYTALK Platform',
        detail: 'Full-stack anonymous communication platform built with React, Node.js, Express, and Firebase.',
      },
      {
        label: 'CHATTRIX Real-Time Chat',
        detail: 'Real-time interactive messaging platform powered by React, Node.js, Express, and MongoDB.',
      },
    ],
  },
  openings: {
    title: 'Available for Opportunities',
    lead: 'Currently seeking opportunities in Software Development, AI Training, Account Operations, and Data Analytics.',
    formPrompt: 'Let me know about openings on your team.',
    submitLabel: 'Submit details',
  },
  shop: {
    title: 'Artifacts & Resources',
    lead: 'Technical writeups, code repositories, and documentation created across academic and professional projects.',
    items: [
      {
        label: 'GitHub Repositories',
        detail: 'Open-source code, full-stack web applications, and algorithmic problem-solving.',
      },
      {
        label: 'Technical Documentation & Reports',
        detail: 'Structured specifications, quality control criteria, and system architecture guides.',
      },
    ],
  },
};

export function AgencyPanel({ topic, onClose }: AgencyPanelProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setSubmitted(false);
    setError('');
    setMessage('');
  }, [topic]);

  useEffect(() => {
    if (!topic) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [topic, onClose]);

  if (!topic) return null;

  const content = TOPIC_COPY[topic];

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!emailPattern.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!message.trim()) {
      setError('Please enter a brief note.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="agency-panel-title"
      className="fixed inset-0 z-20 flex items-end md:items-center justify-center bg-black/35 backdrop-blur-xs p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white text-black border border-black/10 rounded-2xl p-6 sm:p-8 shadow-2xl max-h-[85vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-4">
          <h2
            id="agency-panel-title"
            className="font-heading text-[24px] sm:text-[28px] tracking-tight leading-tight"
          >
            {content.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close panel"
            className="text-[14px] text-black/70 hover:text-black underline underline-offset-2 px-2 py-1 cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-black"
          >
            Close
          </button>
        </div>

        <p className="text-[15px] sm:text-[16px] leading-relaxed text-black/80 mb-6">
          {content.lead}
        </p>

        {content.items && (
          <div className="divide-y divide-black/10 border-t border-b border-black/10 mb-6">
            {content.items.map((item) => (
              <div key={item.label} className="py-3.5">
                <div className="text-[15px] font-medium text-black">
                  {item.label}
                </div>
                <div className="text-[13px] sm:text-[14px] text-black/65 mt-0.5">
                  {item.detail}
                </div>
              </div>
            ))}
          </div>
        )}

        {content.formPrompt && (
          <div>
            {submitted ? (
              <div className="border border-black/15 rounded-xl p-4 bg-black/[0.03]">
                <p className="text-[15px] font-medium text-black">
                  Received. Thank you, {name}!
                </p>
                <p className="text-[13px] text-black/70 mt-1">
                  I will follow up at <span className="font-medium text-black">{email}</span>, or you can reach me directly at{' '}
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="underline underline-offset-2 text-black font-medium"
                  >
                    {CONTACT_EMAIL}
                  </a>{' '}
                  ({CONTACT_PHONE}).
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    aria-label="Your name"
                    className="w-full px-3.5 py-2.5 text-[14px] border border-black/15 rounded-lg bg-white text-black placeholder:text-black/40 focus:outline-none focus:border-black"
                  />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email address"
                    aria-label="Email address"
                    className="w-full px-3.5 py-2.5 text-[14px] border border-black/15 rounded-lg bg-white text-black placeholder:text-black/40 focus:outline-none focus:border-black"
                  />
                </div>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={content.formPrompt}
                  aria-label={content.formPrompt}
                  className="w-full px-3.5 py-2.5 text-[14px] border border-black/15 rounded-lg bg-white text-black placeholder:text-black/40 focus:outline-none focus:border-black resize-none"
                />
                {error && (
                  <p role="alert" className="text-[13px] text-red-700">
                    {error}
                  </p>
                )}
                <div className="flex items-center justify-between pt-1">
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-[13px] text-black/65 underline underline-offset-2 hover:text-black"
                  >
                    {CONTACT_EMAIL}
                  </a>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center bg-black text-white rounded-full text-[14px] px-5 py-2 hover:bg-black/85 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-black focus-visible:outline-offset-2"
                  >
                    {content.submitLabel}
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
