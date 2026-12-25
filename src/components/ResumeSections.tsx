import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useScroll, useTransform, type MotionValue } from 'motion/react';
import {
  GraduationCap,
  BookOpen,
  Code2,
  Database,
  ShieldCheck,
  Award,
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  Github,
  Linkedin,
  ExternalLink,
  Layers,
  ArrowUpRight,
  TrendingUp,
  FileCheck2,
} from 'lucide-react';
import { submitContactMessage } from '../services/api';
import { LeadershipJourney } from './LeadershipJourney';

const CONTACT_EMAIL = 'vsishita215@gmail.com';
const CONTACT_PHONE = '+91 9390218260';
const TECHNOLOGIES = [
  { label: 'React', name: 'React' },
  { label: 'Node', name: 'Node.js' },
  { label: 'Express', name: 'Express' },
  { label: 'Mongo', name: 'MongoDB' },
  { label: 'JS', name: 'JavaScript' },
  { label: 'Python', name: 'Python' },
  { label: 'C++', name: 'C++' },
  { label: 'API', name: 'REST API' },
  { label: 'CSS', name: 'CSS' },
  { label: 'Git', name: 'Git' },
];
const ORBIT_MARKS = ['JS', 'C++', 'API', 'DB', 'Py', 'Git'];
const FEATURED_PROJECTS = [
  {
    id: 'probex',
    number: '01',
    title: 'ProbeX',
    description: 'AI interview prep platform that trains you to explain AI out loud for FDE, AI/ML, and evals roles.',
    image: '/assets/probex.png',
    imageAlt: 'ProbeX AI interview preparation platform homepage',
  },
  {
    id: 'anonytalk',
    number: '02',
    title: 'AnonyTalk',
    description: 'An anonymous healing website for mental health.',
    image: '/assets/image-1796149790620.png',
    imageAlt: 'AnonyTalk anonymous mental health website homepage',
  },
  {
    id: 'glawbit',
    number: '03',
    title: 'Glawbit',
    description: 'Data Scientist Job Description Audit & Calibration Engine.',
    image: '/assets/image-1796149869561.png',
    imageAlt: 'Glawbit Data Scientist Job Description Audit and Calibration Engine',
  },
  {
    id: 'aroma-roots',
    number: '04',
    title: 'Aroma Roots',
    description: 'The Aroma of real roots.',
    image: '/assets/image-1796150351229.png',
    imageAlt: 'Aroma Roots homepage featuring spices and herbs',
  },
];

type FeaturedProject = (typeof FEATURED_PROJECTS)[number];

function StackedProjectCard({
  project,
  index,
  totalCards,
  progress,
}: {
  project: FeaturedProject;
  index: number;
  totalCards: number;
  progress: MotionValue<number>;
}) {
  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const scale = useTransform(progress, [index / totalCards, (index + 1) / totalCards], [1, targetScale]);

  return (
    <>
      <motion.article
        className="project-stack-card"
        style={{
          scale,
          top: `calc(6rem + ${index * 28}px)`,
          zIndex: index + 1,
          transformOrigin: 'top center',
          willChange: 'transform',
        }}
      >
        <header className="project-stack-header">
          <div className="project-stack-identity">
            <span className="project-stack-number">{project.number}</span>
            <div className="project-stack-title-wrap">
              <span className="project-stack-category">Featured Project</span>
              <h3 className="project-stack-title">{project.title}</h3>
            </div>
          </div>
        </header>

        <figure className="project-stack-image">
          <img src={project.image} alt={project.imageAlt} loading="lazy" decoding="async" />
        </figure>

        <p className="project-stack-description">{project.description}</p>
      </motion.article>
      {index < totalCards - 1 && <div className="project-stack-spacer" aria-hidden="true" />}
    </>
  );
}

function ProjectStack() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <div ref={containerRef} className="project-stack-container">
      {FEATURED_PROJECTS.map((project, index) => (
        <StackedProjectCard
          key={project.id}
          project={project}
          index={index}
          totalCards={FEATURED_PROJECTS.length}
          progress={scrollYProgress}
        />
      ))}
    </div>
  );
}

function useViewportReveal<T extends HTMLElement>(amount = 0.1) {
  const ref = useRef<T>(null);
  const inView = useInView(ref, { once: false, amount });
  return { ref, inView };
}

function CountUp({
  active,
  to,
  prefix = '',
  suffix = '',
  delay = 900,
  duration = 1400,
}: {
  active: boolean;
  to: number;
  prefix?: string;
  suffix?: string;
  delay?: number;
  duration?: number;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) {
      setCount(0);
      return;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCount(to);
      return;
    }

    let frame = 0;
    const timer = window.setTimeout(() => {
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        setCount(Math.round(to * (1 - Math.pow(1 - progress, 3))));
        if (progress < 1) frame = window.requestAnimationFrame(tick);
      };
      frame = window.requestAnimationFrame(tick);
    }, delay);

    return () => {
      window.clearTimeout(timer);
      window.cancelAnimationFrame(frame);
    };
  }, [active, to, delay, duration]);

  return <span>{prefix}{active ? count : 0}{suffix}</span>;
}

export function ResumeSections() {
  const experienceGlowReveal = useViewportReveal<HTMLDivElement>(0.01);
  const experienceHeaderReveal = useViewportReveal<HTMLDivElement>(0.01);
  const experienceCardReveal = useViewportReveal<HTMLDivElement>();
  const skillsHeaderReveal = useViewportReveal<HTMLDivElement>();
  const technicalSkillsReveal = useViewportReveal<HTMLDivElement>();
  const dataSkillsReveal = useViewportReveal<HTMLDivElement>();
  const operationsSkillsReveal = useViewportReveal<HTMLDivElement>();
  const courseworkReveal = useViewportReveal<HTMLDivElement>();
  const certificationsReveal = useViewportReveal<HTMLDivElement>();

  // Contact Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  // Copy states
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_PHONE);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    if (!name.trim()) {
      setErrorMessage('Please provide your name.');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setErrorMessage('Please provide a valid email address.');
      return;
    }

    if (!message.trim()) {
      setErrorMessage('Please provide a message.');
      return;
    }

    setSubmitting(true);

    try {
      const res = await submitContactMessage({
        name: name.trim(),
        email: email.trim(),
        subject: subject.trim() || 'General Inquiry',
        message: message.trim(),
      });

      if (res.success) {
        setSuccessMessage(res.message);
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
      } else {
        setErrorMessage(res.error || 'Failed to submit message.');
      }
    } catch {
      setErrorMessage('An unexpected error occurred. Please reach out via email directly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative z-10 text-white divide-y divide-white/10">
      {/* ========================================================
          1. CAREER INTRODUCTION & EDUCATION SECTION
      ======================================================== */}
      <section className="pb-14 pt-4 px-5 sm:px-8 md:px-12 max-w-7xl mx-auto">

        <section aria-label="Career introduction" className="px-5 sm:px-8 md:px-12 pb-12 pt-8">
          <div className="career-orbit-copy">
            <p className="text-2xl sm:text-3xl font-medium text-white leading-snug">
              Engineering thoughtful solutions to <span className="text-red-400">real-world problems.</span>
            </p>
            <p className="mt-3 text-base sm:text-lg text-white/80">
              Turning complex ideas into technology people can rely on.
            </p>
          </div>

          <div className="career-orbit-scene">
            <div className="career-tech-cluster" role="list" aria-label="Technologies I work with">
              {TECHNOLOGIES.map((technology, index) => (
                <span
                  key={technology.name}
                  className="career-tech-chip"
                  role="listitem"
                  aria-label={technology.name}
                  title={technology.name}
                  style={{ animationDelay: `${index * -0.22}s` }}
                >
                  {technology.label}
                </span>
              ))}
            </div>

            <svg className="career-orbit-lines" viewBox="0 0 600 320" preserveAspectRatio="none" aria-hidden="true">
              <g className="career-connectors">
                <path d="M190 72 C220 120 270 155 300 220" />
                <path d="M245 72 C260 125 285 165 300 220" />
                <path d="M300 72 C300 128 300 170 300 220" />
                <path d="M355 72 C340 125 315 165 300 220" />
                <path d="M410 72 C380 120 330 155 300 220" />
              </g>
              <g className="career-orbit-ellipses">
                <ellipse className="career-orbit-ring career-orbit-ring-1" cx="300" cy="225" rx="268" ry="70" />
                <ellipse className="career-orbit-ring career-orbit-ring-2" cx="300" cy="225" rx="226" ry="59" />
                <ellipse className="career-orbit-ring career-orbit-ring-3" cx="300" cy="225" rx="178" ry="46" />
                <ellipse className="career-orbit-pulse career-orbit-pulse-1" pathLength="100" cx="300" cy="225" rx="268" ry="70" />
                <ellipse className="career-orbit-pulse career-orbit-pulse-2" pathLength="100" cx="300" cy="225" rx="226" ry="59" />
                <ellipse className="career-orbit-pulse career-orbit-pulse-3" pathLength="100" cx="300" cy="225" rx="178" ry="46" />
              </g>
            </svg>

            <div className="career-orbit-hub" aria-label="V Shree Ishitha">
              <Code2 className="w-8 h-8 text-red-200" />
              <span>VS</span>
            </div>

            <ul className="career-orbit-track" aria-label="Orbiting technology markers">
              {ORBIT_MARKS.map((mark, index) => (
                <li
                  key={mark}
                  className="career-orbit-point"
                  style={{ '--orbit-angle': `${(index * 360) / ORBIT_MARKS.length}deg` } as React.CSSProperties}
                >
                  <span className="career-orbit-badge">{mark}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Education Timeline */}
        <div className="mb-12">
          <div className="mb-6">
            <h2 className="text-2xl sm:text-3xl font-bold font-heading tracking-tight">
            Educational Background
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
            {/* Chandigarh University */}
            <div className="p-6 sm:p-8 rounded-2xl bg-white/5 border border-white/15 border-t-2 border-t-red-300/70 shadow-[0_20px_60px_rgba(0,0,0,0.2)] flex flex-col justify-between transition-colors hover:border-white/25">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                  <span className="text-[11px] font-mono font-semibold uppercase tracking-wide px-3 py-1.5 rounded-full bg-red-400/10 text-red-200 border border-red-300/20">
                    Aug 2023 – Jun 2027
                  </span>
                  <span className="text-xs font-mono uppercase tracking-widest text-white/50">Degree</span>
                </div>
                <h3 className="text-2xl font-bold font-heading mb-2">
                  Chandigarh University
                </h3>
                <div className="text-base text-red-200 font-semibold mb-4">
                  B.E. In Computer Science
                </div>
                <p className="text-sm text-white/75 leading-relaxed">
                  Focusing on core engineering fundamentals, data structures, cloud platforms, database systems, and active campus leadership in IEEE and Sci-Fi innovation chapters.
                </p>
              </div>
              <div className="pt-5 mt-6 border-t border-white/10 flex items-center gap-2 text-xs font-mono uppercase tracking-wide text-white/55">
                <GraduationCap className="w-4 h-4 text-red-200/80" />
                <span>Undergraduate Engineering</span>
              </div>
            </div>

            {/* Kendriya Vidyalaya */}
            <div className="p-6 sm:p-8 rounded-2xl bg-white/5 border border-white/15 border-t-2 border-t-white/30 shadow-[0_20px_60px_rgba(0,0,0,0.2)] flex flex-col justify-between transition-colors hover:border-white/25">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                  <span className="text-[11px] font-mono font-semibold uppercase tracking-wide px-3 py-1.5 rounded-full bg-white/8 text-white/85 border border-white/15">
                    Apr 2021 – May 2023
                  </span>
                  <span className="text-xs font-mono uppercase tracking-widest text-white/50">Secondary</span>
                </div>
                <h3 className="text-2xl font-bold font-heading mb-2">
                  Kendriya Vidyalaya
                </h3>
                <div className="text-base text-white/85 font-semibold mb-4">
                  Senior Secondary – PCM with Computer Science
                </div>
                <p className="text-sm text-white/70 leading-relaxed">
                  Rigorous foundational curriculum in Physics, Chemistry, Mathematics, and Computer Science with high academic standing.
                </p>
              </div>
              <div className="pt-5 mt-6 border-t border-white/10 flex items-center gap-2 text-xs font-mono uppercase tracking-wide text-white/55">
                <GraduationCap className="w-4 h-4 text-white/70" />
                <span>Foundational Computing</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          2. EXPERIENCE SECTION (#experience)
      ======================================================== */}
      <section id="experience" className="relative scroll-mt-20 py-16 px-5 sm:px-8 md:px-12 max-w-7xl mx-auto overflow-hidden">
        <div ref={experienceGlowReveal.ref} data-in={experienceGlowReveal.inView} className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="ex-glow" />
        </div>

        <div className="relative z-10">
          <div ref={experienceHeaderReveal.ref} data-in={experienceHeaderReveal.inView} className="max-w-3xl mb-8">
            <div className="ex-mask">
              <h2 className="ex-title text-3xl sm:text-5xl font-bold font-heading tracking-tight text-white mb-3">
                Experience
              </h2>
            </div>
            <p className="ex-sub text-lg text-white/70">
              Real-world software development, AI model training inputs, code review, and quality control.
            </p>
          </div>

          <div
            ref={experienceCardReveal.ref}
            data-in={experienceCardReveal.inView}
            className="ex-card rounded-[2.5rem] bg-white/[0.05] border border-white/10 p-8 sm:p-12 lg:p-16"
          >
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8">
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <span
                    style={{ '--d': 200 } as React.CSSProperties}
                    className="ex-pop text-xs font-mono uppercase px-4 py-2 rounded-full bg-red-500/10 text-[#ff6f61] border border-red-400/30"
                  >
                    Remote
                  </span>
                  <span style={{ '--d': 350 } as React.CSSProperties} className="ex-up text-sm font-mono text-white/60">
                    Mar 2026 – Aug 2026
                  </span>
                </div>

                <div className="ex-mask">
                  <h3 className="ex-company text-3xl sm:text-5xl font-bold font-heading tracking-tight text-white/85">
                    Invisible Technologies
                  </h3>
                </div>
                <p className="ex-role text-xl sm:text-2xl text-[#ff6f61] mt-2">
                  AI Trainer – Software Development
                </p>
              </div>

              <div className="ex-stat flex items-center gap-4 rounded-3xl bg-emerald-900/20 border border-emerald-400/20 px-6 py-5 self-start">
                <div className="text-4xl sm:text-5xl font-bold font-heading text-emerald-400 tabular-nums">
                  <CountUp active={experienceCardReveal.inView} to={80} prefix="+" suffix="%" />
                </div>
                <p className="max-w-[11rem] text-xs font-mono text-white/70 leading-relaxed">
                  Reported increase in user engagement for AI deployment
                </p>
              </div>
            </div>

            <div style={{ '--d': 900 } as React.CSSProperties} className="ex-line h-px bg-white/10 my-7" />

            <div className="ex-label text-xs font-mono uppercase font-semibold text-white/50 mb-6">
              Key Responsibilities &amp; Achievements
            </div>
            <ul className="space-y-4">
              {[
                'Wrote and reviewed Python, JavaScript, and C++ code for data processing and tool scripts, working carefully with technical requirements and structured information.',
                'Applied quality-control checks to identify data inaccuracies and improve the reliability of model-training inputs.',
                'Contributed to an AI deployment reported to have increased user engagement by 80%.',
              ].map((highlight, index) => (
                <li key={highlight} style={{ '--i': index } as React.CSSProperties} className="ex-bullet flex items-start gap-4">
                  <CheckCircle2 className="ex-draw w-6 h-6 flex-none mt-0.5 text-[#ff6f61]" />
                  <span className="text-lg text-white/90 leading-relaxed">{highlight}</span>
                </li>
              ))}
            </ul>

            <div style={{ '--d': 1200 } as React.CSSProperties} className="ex-line h-px bg-white/10 my-7" />

            <div className="ex-label text-xs font-mono uppercase font-semibold text-white/50 mb-5">
              Core Skills &amp; Tools
            </div>
            <div className="flex flex-wrap gap-3">
              {[
                'Python',
                'JavaScript',
                'C++',
                'Data Processing',
                'Quality Control',
                'Model-Training Inputs',
                'Tool Scripting',
                'Structured Information',
              ].map((skill, index) => (
                <span
                  key={skill}
                  style={{ '--i': index } as React.CSSProperties}
                  className="ex-chip text-sm font-mono px-5 py-2.5 rounded-full bg-white/[0.05] border border-white/10 text-white/80"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          3. PROJECTS SECTION (#projects)
      ======================================================== */}
      <section id="projects" className="project-stack-section">
        <h2 className="project-stack-heading">Projects</h2>
        <p className="project-stack-intro">
          Three digital experiences spanning mental wellness, job-description analysis, and rooted commerce.
        </p>
        <ProjectStack />
      </section>

      {/* ========================================================
          4. SKILLS & CERTIFICATIONS SECTION (#skills)
      ======================================================== */}
      <section id="skills" className="scroll-mt-20 py-16 px-5 sm:px-8 md:px-12 max-w-7xl mx-auto">
        <div
          ref={skillsHeaderReveal.ref}
          data-in={skillsHeaderReveal.inView}
          className="relative isolate overflow-hidden max-w-3xl mb-8"
        >
          <div className="sk-glow" aria-hidden="true" />
          <div className="relative z-10">
            <div className="sk-mask">
              <h2 className="sk-title text-3xl sm:text-5xl font-bold font-heading tracking-tight text-white mb-3">
                Skills & Certifications
              </h2>
            </div>
            <p className="sk-sub text-lg text-white/70">
              Technical competencies, data handling proficiency, account operations, and industry credentials.
            </p>
          </div>
        </div>

        <div ref={technicalSkillsReveal.ref} data-in={technicalSkillsReveal.inView} className="mb-10">
          <div className="text-xs font-mono uppercase tracking-widest text-red-400 font-semibold mb-4">
            Technical Understanding
          </div>
          <div className="flex flex-wrap gap-2.5">
            {['Python', 'C++', 'JavaScript', 'React.js', 'Node.js', 'REST APIs', 'CSS', 'Git'].map((skill, index) => (
              <span
                key={skill}
                className="sk-pop inline-flex px-4 py-2 rounded-xl text-sm font-mono bg-white/[0.04] text-white border border-white/10 hover:border-red-400 transition-colors"
                style={{ '--i': index } as React.CSSProperties}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div ref={dataSkillsReveal.ref} data-in={dataSkillsReveal.inView} className="mb-10">
          <div className="text-xs font-mono uppercase tracking-widest text-red-400 font-semibold mb-4">
            Data and Productivity
          </div>
          <div className="flex flex-wrap gap-2.5">
            {['Microsoft Excel', 'SQL', 'Data Analytics', 'Exploratory Data Analysis (EDA)', 'ETL', 'Firebase', 'MongoDB'].map((skill, index) => (
              <span
                key={skill}
                className="sk-rise inline-flex px-4 py-2 rounded-xl text-sm font-mono bg-white/[0.04] text-white/90 border border-white/10 hover:border-amber-400 transition-colors"
                style={{ '--i': index } as React.CSSProperties}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div ref={operationsSkillsReveal.ref} data-in={operationsSkillsReveal.inView} className="mb-12">
          <div className="text-xs font-mono uppercase tracking-widest text-red-400 font-semibold mb-4">
            Account Operations-Relevant Skills
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              'Data accuracy and quality control',
              'Structured data handling',
              'Information verification',
              'Attention to detail',
              'Analytical problem-solving',
              'Task ownership',
              'Teamwork',
              'Written and verbal communication',
            ].map((item, index) => (
              <div
                key={item}
                className="sk-rise p-4 rounded-xl bg-white/[0.02] border border-white/5 flex items-center gap-2.5 text-xs sm:text-sm text-white/80"
                style={{ '--i': index } as React.CSSProperties}
              >
                <ShieldCheck className="sk-draw w-4 h-4 text-emerald-400 shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Relevant Coursework */}
        <div ref={courseworkReveal.ref} data-in={courseworkReveal.inView} className="mb-12">
          <div className="text-xs font-mono uppercase tracking-widest text-red-400 font-semibold mb-6">
            Relevant Coursework
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {[
              'Data Structures & Algorithms',
              'Database Management Systems',
              'Computer Networks',
              'Cloud Computing',
              'Software Engineering',
            ].map((course, index) => (
              <div
                key={course}
                className="sk-rise p-4 rounded-2xl bg-white/[0.02] border border-white/10 text-left flex flex-col items-start justify-center gap-2"
                style={{ '--i': index } as React.CSSProperties}
              >
                <BookOpen className="sk-draw w-5 h-5 text-red-400" />
                <span className="text-xs sm:text-sm font-medium text-white">{course}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications Sub-section */}
        <div ref={certificationsReveal.ref} data-in={certificationsReveal.inView}>
          <div className="text-xs font-mono uppercase tracking-widest text-red-400 font-semibold mb-6">
            Certifications
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'AI Agents and Agentic AI with Python and Generative AI',
                issuer: 'Coursera',
                badge: 'Agentic AI & LLMs',
                href: '/assets/certificate-ai-agents.png',
              },
              {
                title: 'Spring and Angular Full Stack Developer',
                issuer: 'Infosys Springboard',
                badge: 'Full Stack Development',
                href: '/assets/certificate-spring-angular.png',
              },
              {
                title: 'Programming Fundamentals using Python - Part 1',
                issuer: 'Infosys',
                badge: 'Programming Core',
                href: '/assets/certificate-python-fundamentals.png',
              },
            ].map((cert, index) => (
              <div key={cert.title} className="sk-flip-wrap">
                <a
                  href={cert.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open certificate: ${cert.title}`}
                  className="sk-flip block h-full p-6 rounded-2xl bg-white/[0.03] border border-white/10 flex flex-col justify-between transition-colors hover:bg-white/[0.06] hover:border-white/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-300"
                  style={{ '--i': index } as React.CSSProperties}
                >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-mono uppercase px-2.5 py-0.5 rounded-full bg-red-500/10 text-red-400 border border-red-500/20">
                      {cert.issuer}
                    </span>
                    <span className="flex items-center gap-2 text-amber-400">
                      <Award className="sk-draw w-4 h-4" />
                      <ExternalLink className="w-3.5 h-3.5 text-white/50" />
                    </span>
                  </div>
                  <h4 className="text-lg font-bold font-heading text-white mb-2">
                    {cert.title}
                  </h4>
                </div>
                <div className="pt-4 mt-4 border-t border-white/10 text-xs font-mono text-white/50">
                  {cert.badge}
                </div>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          5. LEADERSHIP & ACHIEVEMENTS SECTION (#leadership)
      ======================================================== */}
      <LeadershipJourney />

      {/* ========================================================
          6. CONTACT SECTION (#contact)
      ======================================================== */}
      <section id="contact" className="scroll-mt-20 py-16 px-5 sm:px-8 md:px-12 max-w-7xl mx-auto">
        <div className="max-w-3xl mb-8">
          <h2 className="text-3xl sm:text-5xl font-bold font-heading tracking-tight text-white mb-3">
            Get in Touch
          </h2>
          <p className="text-lg text-white/70">
            Open for software development roles, AI training opportunities, account operations, and engineering collaborations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left: Contact Info Cards */}
          <div className="lg:col-span-2 space-y-4">
            {/* Email Card */}
            <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-red-600/10 border border-red-500/20 flex items-center justify-center text-red-400 mb-3">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="text-xs font-mono uppercase text-white/50 mb-1">
                  Email
                </div>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-base sm:text-lg font-bold text-white hover:text-red-400 transition-colors block break-all"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-mono text-white/70 hover:text-white transition-colors cursor-pointer self-start"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-300">Copied to clipboard</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy email</span>
                  </>
                )}
              </button>
            </div>

            {/* Phone Card */}
            <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-emerald-600/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-3">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="text-xs font-mono uppercase text-white/50 mb-1">
                  Phone
                </div>
                <a
                  href={`tel:${CONTACT_PHONE}`}
                  className="text-base sm:text-lg font-bold text-white hover:text-emerald-400 transition-colors block"
                >
                  {CONTACT_PHONE}
                </a>
              </div>
              <button
                type="button"
                onClick={handleCopyPhone}
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-mono text-white/70 hover:text-white transition-colors cursor-pointer self-start"
              >
                {copiedPhone ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-300">Copied to clipboard</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy phone</span>
                  </>
                )}
              </button>
            </div>

            {/* Profiles */}
            <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10">
              <div className="text-xs font-mono uppercase text-white/50 mb-3">
                Profiles
              </div>
              <div className="flex gap-3">
                <a
                  href="https://github.com/Ishita215"
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center gap-2 text-sm text-white hover:bg-white/10 transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/ishitha-v-62918228a/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center gap-2 text-sm text-white hover:bg-white/10 transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Interactive MERN Contact Form */}
          <div className="lg:col-span-3 p-8 sm:p-10 rounded-3xl bg-white/[0.03] border border-white/10 shadow-2xl">
            <h3 className="text-2xl font-bold font-heading text-white mb-2">
              Send a Message
            </h3>
            <p className="text-xs text-white/60 font-mono mb-6">
              Connected directly to Express.js REST API
            </p>

            {successMessage ? (
              <div className="p-8 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-left space-y-4 my-6">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-0">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="text-xl font-bold text-white">Message Received!</h4>
                <p className="text-sm text-white/80 max-w-md mx-0 leading-relaxed">
                  {successMessage}
                </p>
                <button
                  type="button"
                  onClick={() => setSuccessMessage('')}
                  className="px-5 py-2 rounded-full bg-white text-black font-semibold text-xs hover:bg-neutral-200 transition-colors cursor-pointer"
                >
                  Send another note
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="form-name" className="block text-xs font-mono text-white/70 mb-1.5">
                      Your Name *
                    </label>
                    <input
                      id="form-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      required
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/15 text-white placeholder:text-white/30 text-sm focus:outline-none focus:border-red-400 transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="form-email" className="block text-xs font-mono text-white/70 mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id="form-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      required
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/15 text-white placeholder:text-white/30 text-sm focus:outline-none focus:border-red-400 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="form-subject" className="block text-xs font-mono text-white/70 mb-1.5">
                    Subject
                  </label>
                  <input
                    id="form-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Opportunity or Project Collaboration"
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/15 text-white placeholder:text-white/30 text-sm focus:outline-none focus:border-red-400 transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="form-message" className="block text-xs font-mono text-white/70 mb-1.5">
                    Message *
                  </label>
                  <textarea
                    id="form-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about the role, technical requirements, or opportunity..."
                    required
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/15 text-white placeholder:text-white/30 text-sm focus:outline-none focus:border-red-400 transition-colors resize-none"
                  />
                </div>

                {errorMessage && (
                  <div className="flex items-center gap-2 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-xs text-red-300">
                    <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="pt-2 flex items-center justify-between">
                  <span className="text-xs font-mono text-white/40">
                    Direct delivery to Ishitha
                  </span>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-semibold text-sm px-6 py-3 rounded-full transition-all shadow-lg shadow-red-600/30 disabled:opacity-50 cursor-pointer"
                  >
                    {submitting ? (
                      <span>Sending...</span>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
