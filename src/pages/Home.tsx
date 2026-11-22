import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Sparkles,
  Terminal,
  Database,
  Layers,
  Cpu,
  Brain,
  Code2,
  CheckCircle2,
  Copy,
  Check,
  ChevronRight,
  Briefcase,
  Award,
  ExternalLink,
} from 'lucide-react';
import { BackgroundVideo } from '../components/BackgroundVideo';
import { useTypewriter } from '../hooks/useTypewriter';

const CONTACT_EMAIL = 'vsishita215@gmail.com';

const STATS = [
  { value: '+80%', label: 'AI Engagement Boost', detail: 'Invisible Technologies deployment' },
  { value: '2+', label: 'Flagship MERN Apps', detail: 'ANONYTALK & CHATTRIX' },
  { value: '500+', label: 'Hackathon Finalist', detail: 'Technothon 2023 teams' },
  { value: '3', label: 'Industry Certifications', detail: 'Coursera & Infosys verified' },
];

const MERN_PILLARS = [
  {
    name: 'MongoDB',
    role: 'Database & Aggregation',
    description: 'Document-oriented database, schema design, and clustering used in CHATTRIX.',
    color: 'from-emerald-500/20 to-emerald-950/40 text-emerald-400 border-emerald-500/30',
  },
  {
    name: 'Express.js',
    role: 'Backend REST API',
    description: 'Lightweight, modular routing and robust middleware for enterprise services.',
    color: 'from-amber-500/20 to-amber-950/40 text-amber-400 border-amber-500/30',
  },
  {
    name: 'React 19',
    role: 'Reactive Frontend',
    description: 'Component architecture, responsive hooks, and dynamic client-side rendering.',
    color: 'from-cyan-500/20 to-cyan-950/40 text-cyan-400 border-cyan-500/30',
  },
  {
    name: 'Node.js',
    role: 'Runtime & Asynchronous I/O',
    description: 'High-performance JavaScript runtime powering scalable network servers.',
    color: 'from-green-500/20 to-green-950/40 text-green-400 border-green-500/30',
  },
];

export function Home() {
  const { displayed, done } = useTypewriter(
    'I build responsive web platforms, train AI models, and engineer reliable full-stack systems. What are we building together?',
    32,
    400
  );
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      const el = document.createElement('textarea');
      el.value = CONTACT_EMAIL;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#09090b] text-white">
      {/* Hero Section with Interactive Background Video */}
      <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background Scrubber Video */}
        <BackgroundVideo />

        {/* Gradient dark overlay so typography has pristine contrast */}
        <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#09090b]/80 via-[#09090b]/70 to-[#09090b] pointer-events-none" />

        <div className="relative z-10 max-w-5xl mx-auto w-full flex flex-col items-start gap-6">
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.08] border border-white/15 backdrop-blur-md text-xs font-mono text-white/90 shadow-lg">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>MERN Stack Engineer & AI Trainer · Available for Opportunities</span>
          </div>

          {/* Hero Name & Title */}
          <div className="flex flex-col gap-2">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold font-heading tracking-tight text-white leading-[1.08]">
              V Shree Ishitha
            </h1>
            <p className="text-lg sm:text-2xl text-red-400 font-medium tracking-tight">
              Software Developer · AI Trainer · Computer Science Engineer
            </p>
          </div>

          {/* Typewriter Prompt */}
          <div className="max-w-2xl min-h-[64px]">
            <p className="text-base sm:text-xl text-white/85 leading-relaxed font-normal">
              {displayed}
              {!done && (
                <span
                  aria-hidden="true"
                  className="inline-block w-[2px] h-[1.1em] bg-red-400 align-middle ml-1 animate-blink"
                />
              )}
            </p>
          </div>

          {/* Hero Action CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 bg-white text-black hover:bg-neutral-200 px-6 py-3 rounded-full text-sm font-semibold transition-all shadow-xl hover:scale-[1.02] cursor-pointer"
            >
              <span>Explore Projects</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/experience"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 text-white border border-white/20 px-6 py-3 rounded-full text-sm font-medium transition-all backdrop-blur-md cursor-pointer"
            >
              <Briefcase className="w-4 h-4 text-red-400" />
              <span>Work Experience</span>
            </Link>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 bg-white/[0.06] hover:bg-white/[0.12] text-white border border-white/15 px-5 py-3 rounded-full text-sm font-mono transition-all backdrop-blur-md cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span className="text-emerald-300 font-semibold">Copied Email!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-white/70" />
                  <span>{CONTACT_EMAIL}</span>
                </>
              )}
            </button>
          </div>

          {/* Interactive video notice */}
          <div className="mt-4 text-xs font-mono text-white/50 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
            <span>Interactive background video scrubs dynamically with your mouse pointer velocity</span>
          </div>
        </div>
      </section>

      {/* Metrics Banner Section */}
      <section className="relative z-10 border-y border-white/10 bg-[#0c0c12]/90 backdrop-blur-md py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col p-5 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/15 transition-all"
              >
                <div className="text-3xl sm:text-4xl font-bold font-heading text-white tracking-tight">
                  {stat.value}
                </div>
                <div className="text-sm font-semibold text-red-400 mt-1">
                  {stat.label}
                </div>
                <div className="text-xs text-white/50 mt-0.5">
                  {stat.detail}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MERN Architecture Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-red-400 font-semibold mb-2">
              Full-Stack Architecture
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading tracking-tight text-white">
              Built with the MERN Stack
            </h2>
          </div>
          <p className="text-white/60 text-sm max-w-md">
            Engineered end-to-end with MongoDB document storage, Node/Express RESTful APIs, and React interfaces.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {MERN_PILLARS.map((pillar) => (
            <div
              key={pillar.name}
              className={`p-6 rounded-2xl bg-gradient-to-b ${pillar.color} border backdrop-blur-md flex flex-col justify-between hover:scale-[1.02] transition-transform`}
            >
              <div>
                <div className="text-xs font-mono uppercase tracking-widest text-white/60 font-semibold">
                  {pillar.role}
                </div>
                <h3 className="text-2xl font-bold font-heading text-white mt-1 mb-3">
                  {pillar.name}
                </h3>
                <p className="text-white/75 text-sm leading-relaxed">
                  {pillar.description}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-white/50">
                <span>Production Standard</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Projects Teaser */}
      <section className="py-20 border-t border-white/10 bg-[#0a0a0f]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-red-400 font-semibold mb-2">
                Engineering Projects
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold font-heading tracking-tight text-white">
                Featured Flagship Work
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-white hover:text-red-400 transition-colors"
            >
              <span>View all project details</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Project 1: ANONYTALK */}
            <div className="group p-8 rounded-3xl bg-white/[0.03] border border-white/10 hover:border-white/20 transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-xs font-mono uppercase tracking-wider px-3 py-1 rounded-full bg-red-500/10 text-red-400 border border-red-500/20">
                    Anonymous Communication
                  </span>
                  <span className="text-xs font-mono text-white/40">
                    Feb 2025 – May 2025
                  </span>
                </div>

                <h3 className="text-2xl font-bold font-heading text-white group-hover:text-red-400 transition-colors mb-2">
                  ANONYTALK
                </h3>
                <p className="text-white/70 text-sm leading-relaxed mb-6">
                  Built a full-stack anonymous communication platform for sharing messages and interacting without revealing user identities. Engineered with responsive React UI, Node/Express REST APIs, and Firebase-based data management.
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {['React', 'Node.js', 'Express', 'Firebase', 'REST APIs'].map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg text-xs font-mono bg-white/5 text-white/80 border border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-white group-hover:text-red-400 transition-colors"
                >
                  <span>Explore Architecture & Details</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Project 2: CHATTRIX */}
            <div className="group p-8 rounded-3xl bg-white/[0.03] border border-white/10 hover:border-white/20 transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-xs font-mono uppercase tracking-wider px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    Real-Time Messaging
                  </span>
                  <span className="text-xs font-mono text-white/40">
                    Jun 2025 – Sep 2025
                  </span>
                </div>

                <h3 className="text-2xl font-bold font-heading text-white group-hover:text-amber-400 transition-colors mb-2">
                  CHATTRIX
                </h3>
                <p className="text-white/70 text-sm leading-relaxed mb-6">
                  Developed a real-time chat application with an interactive web interface and persistent message storage. Engineered RESTful backend services using Node.js & Express with MongoDB document persistence and responsive React components.
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {['React', 'Node.js', 'Express', 'MongoDB', 'REST APIs', 'WebSockets'].map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg text-xs font-mono bg-white/5 text-white/80 border border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-white group-hover:text-amber-400 transition-colors"
                >
                  <span>Explore Architecture & Details</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Spotlight */}
      <section className="py-20 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-red-950/30 via-black to-neutral-950/40 border border-red-500/20 backdrop-blur-md flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-xs font-mono text-red-400 mb-4">
                <Brain className="w-3.5 h-3.5" />
                <span>Professional Experience Spotlight</span>
              </div>
              <h3 className="text-3xl font-bold font-heading text-white mb-2">
                Invisible Technologies · AI Trainer
              </h3>
              <p className="text-white/70 text-sm leading-relaxed mb-4">
                Authored and reviewed Python, JavaScript, and C++ code for data processing and automated tool scripts. Executed stringent quality-control checks to identify inaccuracies in model-training inputs—contributing to an AI deployment reported to have increased user engagement by 80%.
              </p>
              <div className="flex flex-wrap gap-2 text-xs font-mono text-white/60">
                <span className="px-2.5 py-1 rounded bg-white/5 border border-white/10">Mar 2026 – Aug 2026</span>
                <span className="px-2.5 py-1 rounded bg-white/5 border border-white/10">Remote</span>
                <span className="px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">+80% User Engagement</span>
              </div>
            </div>

            <Link
              to="/experience"
              className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white font-medium px-6 py-3.5 rounded-full text-sm transition-colors shadow-lg shadow-red-600/30 whitespace-nowrap"
            >
              <span>View Full Experience</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Call-to-Action Banner */}
      <section className="py-20 border-t border-white/10 bg-gradient-to-b from-black to-[#09090b] text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center gap-6">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-red-600 to-amber-500 flex items-center justify-center text-white shadow-xl shadow-red-500/30">
            <Sparkles className="w-6 h-6" />
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-heading tracking-tight text-white">
            Let&apos;s Build Something Remarkable
          </h2>
          <p className="text-white/70 text-base sm:text-lg max-w-xl leading-relaxed">
            Interested in discussing full-stack engineering roles, AI training, or technical collaboration? Let&apos;s connect.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-white text-black hover:bg-neutral-200 font-semibold px-8 py-3.5 rounded-full text-sm transition-all shadow-xl hover:scale-105"
            >
              <span>Get in Touch</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 text-white border border-white/20 px-8 py-3.5 rounded-full text-sm font-medium transition-all"
            >
              <span>Email Directly</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
