import { Link } from 'react-router-dom';
import {
  GraduationCap,
  BookOpen,
  CheckCircle2,
  Brain,
  ShieldCheck,
  Users,
  Compass,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

const EDUCATION = [
  {
    institution: 'Chandigarh University',
    degree: 'Bachelor of Engineering (B.E.) in Computer Science',
    period: 'Aug 2023 – Jun 2027',
    badge: 'Undergraduate Degree',
    location: 'Mohali / Chandigarh, India',
    details: [
      'Focusing on software development, full-stack architectures, algorithms, and distributed systems.',
      'Active leadership: Chairperson of Computer Society (IEEE Student Branch) and Secretary of Sci-Fi Innovation Club.',
      'Core academic excellence in Data Structures, Database Systems, Computer Networks, and Cloud Computing.',
    ],
  },
  {
    institution: 'Kendriya Vidyalaya',
    degree: 'Senior Secondary – PCM with Computer Science',
    period: 'Apr 2021 – May 2023',
    badge: 'Secondary Education',
    location: 'India',
    details: [
      'Specialized in Physics, Chemistry, Mathematics, and Computer Science.',
      'Built a rigorous foundation in computational thinking, programming basics, and mathematical problem-solving.',
    ],
  },
];

const COURSEWORK = [
  { title: 'Data Structures & Algorithms', desc: 'Efficiency analysis, trees, graphs, sorting, and dynamic programming' },
  { title: 'Database Management Systems', desc: 'Relational SQL, normalization, transactions, ACID properties, and indexing' },
  { title: 'Computer Networks', desc: 'OSI model, TCP/IP protocols, socket programming, routing, and HTTP/REST' },
  { title: 'Cloud Computing', desc: 'Virtualization, distributed services, containerization, and cloud deployment' },
  { title: 'Software Engineering', desc: 'SDLC methodologies, agile sprints, clean code, design patterns, and QA testing' },
];

const PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Data Accuracy & Quality Control',
    desc: 'Deep attention to detail when validating model training datasets, checking schema integrity, and eliminating data anomalies.',
  },
  {
    icon: Brain,
    title: 'Analytical Problem-Solving',
    desc: 'Systematic approach to breaking down complex technical problems and architecting clean, maintainable software.',
  },
  {
    icon: Users,
    title: 'Ownership & Coordination',
    desc: 'Proactive leadership in communicating with stakeholders, synchronizing cross-functional teams, and seeing tasks through to completion.',
  },
  {
    icon: Compass,
    title: 'Full-Stack Technical Foundation',
    desc: 'Hands-on experience developing RESTful APIs, reactive interfaces, and scalable database schemas using the MERN stack.',
  },
];

export function About() {
  return (
    <div className="min-h-screen bg-[#09090b] text-white pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb / Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-xs font-mono text-red-400 mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Biography & Academic Background</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading tracking-tight text-white mb-4">
            About V Shree Ishitha
          </h1>
          <p className="text-lg sm:text-xl text-white/70 leading-relaxed">
            Computer Science undergraduate at Chandigarh University with hands-on experience in software development, AI model training, code review, and full-stack systems.
          </p>
        </div>

        {/* Narrative Biography Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
          <div className="lg:col-span-2 p-8 sm:p-10 rounded-3xl bg-white/[0.03] border border-white/10 flex flex-col gap-6">
            <h2 className="text-2xl font-bold font-heading text-white">
              Professional Summary
            </h2>
            <div className="space-y-4 text-white/80 leading-relaxed text-base">
              <p>
                Hi, I am Ishitha, a Computer Science undergraduate with hands-on experience in software development, AI training, code review, data processing, and quality control. Skilled in working with structured data, checking information for accuracy, developing and integrating REST APIs, and collaborating across technical projects.
              </p>
              <p>
                My background brings strong written and verbal communication, analytical problem-solving, attention to detail, and a thorough approach to completing work. I take pride in understanding system requirements deeply and ensuring that every component—from client-side rendering to backend database persistence—operates smoothly.
              </p>
              <p>
                I am especially interested in applying a strong technical foundation and an ownership mindset to client account operations, documentation, data accuracy, full-stack software development, and stakeholder coordination.
              </p>
            </div>

            <div className="pt-4 border-t border-white/10 flex flex-wrap gap-3">
              <Link
                to="/experience"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black font-semibold text-sm hover:bg-neutral-200 transition-colors"
              >
                <span>View Work Experience</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 border border-white/20 text-white font-medium text-sm hover:bg-white/15 transition-colors"
              >
                <span>Get in Touch</span>
              </Link>
            </div>
          </div>

          {/* Quick Info Sidebar */}
          <div className="p-8 rounded-3xl bg-gradient-to-b from-red-950/20 to-black border border-white/10 flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold font-heading text-white mb-6">
                Fast Facts
              </h3>

              <div className="space-y-4 text-sm">
                <div>
                  <div className="text-xs font-mono uppercase text-white/50">Current Degree</div>
                  <div className="text-white font-medium mt-0.5">B.E. Computer Science</div>
                </div>
                <div>
                  <div className="text-xs font-mono uppercase text-white/50">University</div>
                  <div className="text-white font-medium mt-0.5">Chandigarh University</div>
                </div>
                <div>
                  <div className="text-xs font-mono uppercase text-white/50">Expected Graduation</div>
                  <div className="text-white font-medium mt-0.5">June 2027</div>
                </div>
                <div>
                  <div className="text-xs font-mono uppercase text-white/50">Core Stack</div>
                  <div className="text-white font-medium mt-0.5">MERN · Python · C++ · Firebase</div>
                </div>
                <div>
                  <div className="text-xs font-mono uppercase text-white/50">Leadership</div>
                  <div className="text-white font-medium mt-0.5">Chairperson, Computer Society (IEEE)</div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-white/10 mt-6">
              <div className="text-xs font-mono text-white/40">
                Email: vsishita215@gmail.com
              </div>
              <div className="text-xs font-mono text-white/40 mt-1">
                Phone: +91 9390218260
              </div>
            </div>
          </div>
        </div>

        {/* Education Timeline */}
        <section className="mb-20">
          <div className="mb-10">
            <div className="text-xs font-mono uppercase tracking-widest text-red-400 font-semibold mb-2">
              Academic Milestones
            </div>
            <h2 className="text-3xl font-bold font-heading tracking-tight text-white">
              Education
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {EDUCATION.map((edu) => (
              <div
                key={edu.institution}
                className="p-8 rounded-3xl bg-white/[0.03] border border-white/10 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-mono uppercase px-3 py-1 rounded-full bg-white/10 text-white/80 border border-white/15">
                      {edu.badge}
                    </span>
                    <span className="text-xs font-mono text-white/50">
                      {edu.period}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold font-heading text-white mb-1">
                    {edu.institution}
                  </h3>
                  <div className="text-sm font-medium text-red-400 mb-4">
                    {edu.degree}
                  </div>

                  <ul className="space-y-2 text-sm text-white/70">
                    {edu.details.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 border-t border-white/10 mt-6 text-xs font-mono text-white/40 flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-white/60" />
                  <span>{edu.location}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Relevant Coursework */}
        <section className="mb-20">
          <div className="mb-10">
            <div className="text-xs font-mono uppercase tracking-widest text-red-400 font-semibold mb-2">
              Curriculum & Theory
            </div>
            <h2 className="text-3xl font-bold font-heading tracking-tight text-white">
              Relevant Coursework
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {COURSEWORK.map((course) => (
              <div
                key={course.title}
                className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-white/20 transition-all flex flex-col justify-between"
              >
                <div>
                  <BookOpen className="w-5 h-5 text-red-400 mb-3" />
                  <h3 className="text-lg font-bold font-heading text-white mb-2">
                    {course.title}
                  </h3>
                  <p className="text-sm text-white/65 leading-relaxed">
                    {course.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Core Pillars / Strengths */}
        <section>
          <div className="mb-10">
            <div className="text-xs font-mono uppercase tracking-widest text-red-400 font-semibold mb-2">
              Operational Competencies
            </div>
            <h2 className="text-3xl font-bold font-heading tracking-tight text-white">
              Core Strengths & Mindset
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-red-600/10 border border-red-500/20 flex items-center justify-center text-red-400 mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold font-heading text-white mb-2">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-white/65 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
