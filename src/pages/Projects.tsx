import { Link } from 'react-router-dom';
import {
  Code2,
  Terminal,
  Database,
  Layers,
  CheckCircle2,
  ExternalLink,
  Github,
  Sparkles,
  ArrowRight,
  Shield,
  MessageSquare,
} from 'lucide-react';

const PROJECTS = [
  {
    id: 'anonytalk',
    title: 'ANONYTALK',
    subtitle: 'Full-Stack Anonymous Communication Platform',
    period: 'Feb 2025 – May 2025',
    category: 'Full-Stack Web Application',
    icon: Shield,
    accent: 'red',
    stack: ['React', 'Node.js', 'Express', 'Firebase', 'REST APIs', 'CSS3'],
    summary:
      'A privacy-first communication platform engineered to allow users to post, interact, and collaborate anonymously without exposing personal credentials or identities.',
    bullets: [
      'Built a full-stack anonymous communication platform for sharing messages and interacting without revealing user identities.',
      'Developed responsive React interfaces and integrated REST APIs with a Node.js and Express backend.',
      'Implemented Firebase-based data management to store and retrieve user-generated information.',
    ],
    architecture: [
      {
        layer: 'Frontend Client',
        tech: 'React 19 & Tailwind CSS',
        detail: 'Dynamic state management for real-time feed updates, responsive component hierarchy, and instant feedback.',
      },
      {
        layer: 'Backend API',
        tech: 'Node.js & Express.js',
        detail: 'RESTful API routing with sanitization middleware, rate-limiting, and error-handling pipelines.',
      },
      {
        layer: 'Database & Cloud',
        tech: 'Firebase Realtime DB',
        detail: 'NoSQL real-time document sync, identity hashing, and automated indexing for message retrieval.',
      },
    ],
  },
  {
    id: 'chattrix',
    title: 'CHATTRIX',
    subtitle: 'Real-Time Interactive Chat Application',
    period: 'Jun 2025 – Sep 2025',
    category: 'MERN Stack Web Application',
    icon: MessageSquare,
    accent: 'amber',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Mongoose', 'REST APIs', 'WebSockets'],
    summary:
      'A low-latency, scalable real-time chat application featuring persistent message history, dynamic user rooms, and a responsive web interface.',
    bullets: [
      'Developed a real-time chat application with an interactive web interface and persistent message storage.',
      'Built RESTful backend services using Node.js and Express and integrated MongoDB for data persistence.',
      'Developed responsive React components and client-server communication to support a consistent user experience.',
    ],
    architecture: [
      {
        layer: 'Frontend Client',
        tech: 'React & Component Hooks',
        detail: 'Event-driven message stream, typing indicators, auto-scroll message history, and responsive mobile layout.',
      },
      {
        layer: 'Backend API & Sockets',
        tech: 'Node.js & Express',
        detail: 'RESTful endpoints for user sessions combined with bi-directional socket communication for instant messaging.',
      },
      {
        layer: 'Database Layer',
        tech: 'MongoDB & Mongoose ODM',
        detail: 'Structured message schemas with timestamps, conversation clustering, and high-throughput query optimization.',
      },
    ],
  },
];

export function Projects() {
  return (
    <div className="min-h-screen bg-[#09090b] text-white pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-xs font-mono text-red-400 mb-4">
            <Code2 className="w-3.5 h-3.5" />
            <span>Software Engineering & Architecture</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading tracking-tight text-white mb-4">
            Featured Projects
          </h1>
          <p className="text-lg sm:text-xl text-white/70 leading-relaxed">
            Full-stack web applications built with modern frontend frameworks, secure REST APIs, and scalable databases.
          </p>
        </div>

        {/* Project Deep-Dive Cards */}
        <div className="space-y-16 mb-20">
          {PROJECTS.map((project) => {
            const Icon = project.icon;
            return (
              <div
                key={project.id}
                className="p-8 sm:p-12 rounded-3xl bg-white/[0.03] border border-white/10 hover:border-white/20 transition-all shadow-2xl"
              >
                {/* Top Row */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white">
                      <Icon className="w-6 h-6 text-red-400" />
                    </div>
                    <div>
                      <h2 className="text-3xl font-bold font-heading text-white">
                        {project.title}
                      </h2>
                      <div className="text-sm font-medium text-red-400">
                        {project.subtitle}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono px-3 py-1 rounded-full bg-white/10 text-white/70 border border-white/15">
                      {project.period}
                    </span>
                    <span className="text-xs font-mono px-3 py-1 rounded-full bg-red-500/10 text-red-400 border border-red-500/20">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Summary & Key Features */}
                <div className="py-8 border-b border-white/10 grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2 space-y-4">
                    <h3 className="text-sm font-mono uppercase tracking-wider text-white/50 font-semibold">
                      Engineering Highlights
                    </h3>
                    <ul className="space-y-3 text-sm sm:text-base text-white/80">
                      {project.bullets.map((bullet, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 flex flex-col justify-between">
                    <div>
                      <h4 className="text-xs font-mono uppercase tracking-wider text-white/50 mb-3 font-semibold">
                        Tech Stack
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-lg text-xs font-mono bg-white/5 text-white/90 border border-white/10"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 mt-4 border-t border-white/10 text-xs font-mono text-white/50">
                      Clean architecture · Fully responsive
                    </div>
                  </div>
                </div>

                {/* Architecture Breakdown */}
                <div className="pt-8">
                  <h3 className="text-sm font-mono uppercase tracking-wider text-white/50 mb-4 font-semibold">
                    System Architecture
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {project.architecture.map((arch) => (
                      <div
                        key={arch.layer}
                        className="p-5 rounded-xl bg-white/[0.02] border border-white/5"
                      >
                        <div className="text-xs font-mono uppercase text-red-400 font-semibold">
                          {arch.layer}
                        </div>
                        <div className="text-sm font-bold text-white mt-0.5 mb-1.5">
                          {arch.tech}
                        </div>
                        <div className="text-xs text-white/65 leading-relaxed">
                          {arch.detail}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-red-950/20 via-black to-neutral-950 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-bold font-heading text-white mb-1">
              Want to see more code or discuss a build?
            </h3>
            <p className="text-sm text-white/70">
              I love building responsive web apps with MERN stack. Let&apos;s connect.
            </p>
          </div>
          <Link
            to="/contact"
            className="px-6 py-3 rounded-full bg-white text-black font-semibold text-sm hover:bg-neutral-200 transition-colors whitespace-nowrap"
          >
            Get in Touch
          </Link>
        </div>
      </div>
    </div>
  );
}
