import { useState } from 'react';
import {
  GraduationCap,
  BookOpen,
  Briefcase,
  Code2,
  Database,
  Cpu,
  ShieldCheck,
  Award,
  Trophy,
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
  Sparkles,
  Layers,
  ArrowUpRight,
  TrendingUp,
  FileCheck2,
} from 'lucide-react';
import { submitContactMessage } from '../services/api';

const CONTACT_EMAIL = 'vsishita215@gmail.com';
const CONTACT_PHONE = '+91 9390218260';

export function ResumeSections() {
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
    <div className="relative z-10 bg-[#09090b] text-white divide-y divide-white/10">
      {/* ========================================================
          1. ABOUT & EDUCATION SECTION (#about)
      ======================================================== */}
      <section id="about" className="scroll-mt-20 py-24 px-5 sm:px-8 md:px-12 max-w-7xl mx-auto">
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-xs font-mono text-red-400 mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Profile & Academic Background</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-heading tracking-tight text-white mb-3">
            About V Shree Ishitha
          </h2>
          <p className="text-lg text-white/70">
            Computer Science undergraduate at Chandigarh University specializing in software development, AI training, and data accuracy.
          </p>
        </div>

        {/* Professional Summary Box */}
        <div className="p-8 sm:p-10 rounded-3xl bg-white/[0.03] border border-white/10 mb-12">
          <h3 className="text-xl font-bold font-heading text-white mb-4">
            Professional Summary
          </h3>
          <p className="text-white/80 leading-relaxed text-base sm:text-lg">
            Computer Science undergraduate with hands-on experience in software development, AI training, code review, data processing, and quality control. Skilled in working with structured data, checking information for accuracy, developing and integrating REST APIs, and collaborating across technical projects. Brings strong written and verbal communication, analytical problem-solving, attention to detail, and a thorough approach to completing work. Interested in applying a technical foundation and an ownership mindset to client account operations, documentation, data accuracy, and stakeholder coordination.
          </p>
        </div>

        {/* Education Timeline */}
        <div className="mb-14">
          <div className="text-xs font-mono uppercase tracking-widest text-red-400 font-semibold mb-6">
            Educational Background
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Chandigarh University */}
            <div className="p-8 rounded-3xl bg-white/[0.02] border border-white/10 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-mono px-3 py-1 rounded-full bg-red-500/10 text-red-400 border border-red-500/20">
                    Aug 2023 – Jun 2027
                  </span>
                  <span className="text-xs font-mono text-white/50">Degree</span>
                </div>
                <h4 className="text-2xl font-bold font-heading text-white mb-1">
                  Chandigarh University
                </h4>
                <div className="text-base text-red-400 font-medium mb-4">
                  B.E. In Computer Science
                </div>
                <p className="text-sm text-white/70 leading-relaxed">
                  Focusing on core engineering fundamentals, data structures, cloud platforms, database systems, and active campus leadership in IEEE and Sci-Fi innovation chapters.
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-white/10 flex items-center gap-2 text-xs font-mono text-white/50">
                <GraduationCap className="w-4 h-4 text-white/60" />
                <span>Undergraduate Engineering</span>
              </div>
            </div>

            {/* Kendriya Vidyalaya */}
            <div className="p-8 rounded-3xl bg-white/[0.02] border border-white/10 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-mono px-3 py-1 rounded-full bg-white/10 text-white/80 border border-white/15">
                    Apr 2021 – May 2023
                  </span>
                  <span className="text-xs font-mono text-white/50">Secondary</span>
                </div>
                <h4 className="text-2xl font-bold font-heading text-white mb-1">
                  Kendriya Vidyalaya
                </h4>
                <div className="text-base text-white/80 font-medium mb-4">
                  Senior Secondary – PCM with Computer Science
                </div>
                <p className="text-sm text-white/70 leading-relaxed">
                  Rigorous foundational curriculum in Physics, Chemistry, Mathematics, and Computer Science with high academic standing.
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-white/10 flex items-center gap-2 text-xs font-mono text-white/50">
                <GraduationCap className="w-4 h-4 text-white/60" />
                <span>Foundational Computing</span>
              </div>
            </div>
          </div>
        </div>

        {/* Relevant Coursework */}
        <div>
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
            ].map((course) => (
              <div
                key={course}
                className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 text-center flex flex-col items-center justify-center gap-2"
              >
                <BookOpen className="w-5 h-5 text-red-400" />
                <span className="text-xs sm:text-sm font-medium text-white">{course}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          2. EXPERIENCE SECTION (#experience)
      ======================================================== */}
      <section id="experience" className="scroll-mt-20 py-24 px-5 sm:px-8 md:px-12 max-w-7xl mx-auto">
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-xs font-mono text-red-400 mb-3">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Professional Career</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-heading tracking-tight text-white mb-3">
            Experience
          </h2>
          <p className="text-lg text-white/70">
            Real-world software development, AI model training inputs, code review, and quality control.
          </p>
        </div>

        {/* Invisible Technologies Role Card */}
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-b from-white/[0.04] to-transparent border border-white/10 shadow-2xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-white/10">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-xs font-mono uppercase px-3 py-1 rounded-full bg-red-500/15 text-red-400 border border-red-500/25">
                  Remote
                </span>
                <span className="text-xs font-mono text-white/50">
                  Mar 2026 – Aug 2026
                </span>
              </div>
              <h3 className="text-3xl sm:text-4xl font-bold font-heading text-white">
                Invisible Technologies
              </h3>
              <div className="text-lg text-red-400 font-medium mt-1">
                AI Trainer – Software Development
              </div>
            </div>

            {/* Impact Metric Badge */}
            <div className="p-4 sm:p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-4 shrink-0">
              <div className="text-3xl sm:text-4xl font-bold font-heading text-emerald-400">
                +80%
              </div>
              <div className="text-xs font-mono text-white/80 max-w-[140px] leading-snug">
                Reported increase in user engagement for AI deployment
              </div>
            </div>
          </div>

          {/* Bullets directly from resume */}
          <div className="py-8 border-b border-white/10">
            <h4 className="text-xs font-mono uppercase tracking-wider text-white/50 mb-4 font-semibold">
              Key Responsibilities & Achievements
            </h4>
            <ul className="space-y-4 text-base text-white/85">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                <span>
                  Wrote and reviewed Python, JavaScript, and C++ code for data processing and tool scripts, working carefully with technical requirements and structured information.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                <span>
                  Applied quality-control checks to identify data inaccuracies and improve the reliability of model-training inputs.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                <span>
                  Contributed to an AI deployment reported to have increased user engagement by 80%.
                </span>
              </li>
            </ul>
          </div>

          {/* Skills Breakdown */}
          <div className="pt-6">
            <div className="text-xs font-mono uppercase tracking-wider text-white/50 mb-3 font-semibold">
              Core Skills & Tools
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                'Python',
                'JavaScript',
                'C++',
                'Data Processing',
                'Quality Control',
                'Model-Training Inputs',
                'Tool Scripting',
                'Structured Information',
              ].map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 rounded-full text-xs font-mono bg-white/5 text-white/80 border border-white/10"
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
      <section id="projects" className="scroll-mt-20 py-24 px-5 sm:px-8 md:px-12 max-w-7xl mx-auto">
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-xs font-mono text-red-400 mb-3">
            <Code2 className="w-3.5 h-3.5" />
            <span>Engineering Showcase</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-heading tracking-tight text-white mb-3">
            Projects
          </h2>
          <p className="text-lg text-white/70">
            Production-ready full-stack applications with responsive interfaces, REST backends, and persistent databases.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Project 1: ANONYTALK */}
          <div className="p-8 sm:p-10 rounded-3xl bg-white/[0.03] border border-white/10 hover:border-white/20 transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-xs font-mono px-3 py-1 rounded-full bg-red-500/10 text-red-400 border border-red-500/20">
                  Feb 2025 – May 2025
                </span>
                <span className="text-xs font-mono text-white/50">Full-Stack App</span>
              </div>

              <h3 className="text-3xl font-bold font-heading text-white mb-2">
                ANONYTALK
              </h3>

              <div className="flex flex-wrap gap-2 mb-6">
                {['React', 'Node.js', 'Express', 'Firebase'].map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-lg text-xs font-mono bg-white/5 text-red-300 border border-white/10"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <ul className="space-y-3 text-sm sm:text-base text-white/80 mb-6">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    Built a full-stack anonymous communication platform for sharing messages and interacting without revealing user identities.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    Developed responsive React interfaces and integrated REST APIs with a Node.js and Express backend.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    Implemented Firebase-based data management to store and retrieve user-generated information.
                  </span>
                </li>
              </ul>
            </div>

            <div className="pt-6 border-t border-white/10 text-xs font-mono text-white/40">
              Identity-shielded communication · Real-time data
            </div>
          </div>

          {/* Project 2: CHATTRIX */}
          <div className="p-8 sm:p-10 rounded-3xl bg-white/[0.03] border border-white/10 hover:border-white/20 transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-xs font-mono px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
                  Jun 2025 – Sep 2025
                </span>
                <span className="text-xs font-mono text-white/50">MERN App</span>
              </div>

              <h3 className="text-3xl font-bold font-heading text-white mb-2">
                CHATTRIX
              </h3>

              <div className="flex flex-wrap gap-2 mb-6">
                {['React', 'Node.js', 'Express', 'MongoDB'].map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-lg text-xs font-mono bg-white/5 text-amber-300 border border-white/10"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <ul className="space-y-3 text-sm sm:text-base text-white/80 mb-6">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <span>
                    Developed a real-time chat application with an interactive web interface and persistent message storage.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <span>
                    Built RESTful backend services using Node.js and Express and integrated MongoDB for data persistence.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <span>
                    Developed responsive React components and client-server communication to support a consistent user experience.
                  </span>
                </li>
              </ul>
            </div>

            <div className="pt-6 border-t border-white/10 text-xs font-mono text-white/40">
              Low-latency messaging · MongoDB document storage
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          4. SKILLS & CERTIFICATIONS SECTION (#skills)
      ======================================================== */}
      <section id="skills" className="scroll-mt-20 py-24 px-5 sm:px-8 md:px-12 max-w-7xl mx-auto">
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-xs font-mono text-red-400 mb-3">
            <Cpu className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-heading tracking-tight text-white mb-3">
            Skills & Certifications
          </h2>
          <p className="text-lg text-white/70">
            Technical competencies, data handling proficiency, account operations, and industry credentials.
          </p>
        </div>

        {/* Skill Category 1: Technical Understanding */}
        <div className="mb-14">
          <div className="text-xs font-mono uppercase tracking-widest text-red-400 font-semibold mb-4">
            Technical Understanding
          </div>
          <div className="flex flex-wrap gap-2.5">
            {['Python', 'C++', 'JavaScript', 'React.js', 'Node.js', 'REST APIs', 'CSS', 'Git'].map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 rounded-xl text-sm font-mono bg-white/[0.04] text-white border border-white/10 hover:border-red-400 transition-colors"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Skill Category 2: Data and Productivity */}
        <div className="mb-14">
          <div className="text-xs font-mono uppercase tracking-widest text-red-400 font-semibold mb-4">
            Data and Productivity
          </div>
          <div className="flex flex-wrap gap-2.5">
            {[
              'Microsoft Excel',
              'SQL',
              'Data Analytics',
              'Exploratory Data Analysis (EDA)',
              'ETL',
              'Firebase',
              'MongoDB',
            ].map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 rounded-xl text-sm font-mono bg-white/[0.04] text-white/90 border border-white/10 hover:border-amber-400 transition-colors"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Skill Category 3: Account Operations-Relevant Skills */}
        <div className="mb-16">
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
            ].map((item) => (
              <div
                key={item}
                className="p-4 rounded-xl bg-white/[0.02] border border-white/5 flex items-center gap-2.5 text-xs sm:text-sm text-white/80"
              >
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications Sub-section */}
        <div>
          <div className="text-xs font-mono uppercase tracking-widest text-red-400 font-semibold mb-6">
            Certifications
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'AI Agents and Agentic AI with Python and Generative AI',
                issuer: 'Coursera',
                badge: 'Agentic AI & LLMs',
              },
              {
                title: 'Spring and Angular Full Stack Developer',
                issuer: 'Infosys Springboard',
                badge: 'Full Stack Development',
              },
              {
                title: 'Python Fundamentals Using Python',
                issuer: 'Infosys',
                badge: 'Programming Core',
              },
            ].map((cert) => (
              <div
                key={cert.title}
                className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-mono uppercase px-2.5 py-0.5 rounded-full bg-red-500/10 text-red-400 border border-red-500/20">
                      {cert.issuer}
                    </span>
                    <Award className="w-4 h-4 text-amber-400" />
                  </div>
                  <h4 className="text-lg font-bold font-heading text-white mb-2">
                    {cert.title}
                  </h4>
                </div>
                <div className="pt-4 mt-4 border-t border-white/10 text-xs font-mono text-white/50">
                  {cert.badge}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          5. LEADERSHIP & ACHIEVEMENTS SECTION (#leadership)
      ======================================================== */}
      <section id="leadership" className="scroll-mt-20 py-24 px-5 sm:px-8 md:px-12 max-w-7xl mx-auto">
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-xs font-mono text-red-400 mb-3">
            <Trophy className="w-3.5 h-3.5" />
            <span>Honors & Leadership</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-heading tracking-tight text-white mb-3">
            Leadership and Achievements
          </h2>
          <p className="text-lg text-white/70">
            Student leadership governance, club operations, and competitive engineering hackathons.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Item 1 */}
          <div className="p-8 rounded-3xl bg-white/[0.03] border border-white/10 flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono uppercase text-red-400 mb-2">
                Executive Student Leadership
              </div>
              <h3 className="text-xl font-bold font-heading text-white mb-3">
                Chairperson, Computer Society
              </h3>
              <div className="text-sm font-medium text-white/80 mb-3">
                IEEE Chandigarh University Student Branch
              </div>
              <p className="text-sm text-white/70 leading-relaxed">
                Held a student leadership position involving collaboration and communication within the student branch. Directed technical initiatives and community building.
              </p>
            </div>
            <div className="pt-4 mt-6 border-t border-white/10 text-xs font-mono text-white/40">
              IEEE Student Branch
            </div>
          </div>

          {/* Item 2 */}
          <div className="p-8 rounded-3xl bg-white/[0.03] border border-white/10 flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono uppercase text-amber-400 mb-2">
                Club Administration
              </div>
              <h3 className="text-xl font-bold font-heading text-white mb-3">
                Secretary
              </h3>
              <div className="text-sm font-medium text-white/80 mb-3">
                Sci-Fi Innovation Club, Chandigarh University
              </div>
              <p className="text-sm text-white/70 leading-relaxed">
                Spearheaded club management, workshops, student technology showcases, and cross-disciplinary innovation projects across the campus.
              </p>
            </div>
            <div className="pt-4 mt-6 border-t border-white/10 text-xs font-mono text-white/40">
              Chandigarh University
            </div>
          </div>

          {/* Item 3 */}
          <div className="p-8 rounded-3xl bg-white/[0.03] border border-white/10 flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono uppercase text-emerald-400 mb-2">
                Hackathon Milestone
              </div>
              <h3 className="text-xl font-bold font-heading text-white mb-3">
                Technothon 2023
              </h3>
              <div className="text-sm font-medium text-white/80 mb-3">
                Finalist among 500+ teams
              </div>
              <p className="text-sm text-white/70 leading-relaxed">
                Selected as a finalist out of more than 500 competing engineering teams for rapid technical prototyping, innovation, and software problem-solving.
              </p>
            </div>
            <div className="pt-4 mt-6 border-t border-white/10 text-xs font-mono text-white/40">
              Competitive Hackathon
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          6. CONTACT SECTION (#contact)
      ======================================================== */}
      <section id="contact" className="scroll-mt-20 py-24 px-5 sm:px-8 md:px-12 max-w-7xl mx-auto">
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-xs font-mono text-red-400 mb-3">
            <Mail className="w-3.5 h-3.5" />
            <span>Direct Outreach</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-heading tracking-tight text-white mb-3">
            Get in Touch
          </h2>
          <p className="text-lg text-white/70">
            Open for software development roles, AI training opportunities, account operations, and engineering collaborations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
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
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center gap-2 text-sm text-white hover:bg-white/10 transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href="https://linkedin.com"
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
              <div className="p-8 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-center space-y-4 my-6">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="text-xl font-bold text-white">Message Received!</h4>
                <p className="text-sm text-white/80 max-w-md mx-auto leading-relaxed">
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
