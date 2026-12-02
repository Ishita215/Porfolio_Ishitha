import { useRef, type CSSProperties } from 'react';
import { useInView } from 'motion/react';
import { Link } from 'react-router-dom';
import {
  Database,
  ShieldCheck,
  Award,
  BookOpen,
  Sparkles,
  CheckCircle2,
  ExternalLink,
  Code2,
} from 'lucide-react';

const TECHNICAL_SKILLS = [
  { name: 'Python', role: 'Data Processing, Scripting & AI', level: 'Advanced' },
  { name: 'C++', role: 'Algorithms & Performance', level: 'Proficient' },
  { name: 'JavaScript', role: 'Full-Stack Web Development', level: 'Advanced' },
  { name: 'React.js', role: 'Component Architecture & Hooks', level: 'Advanced' },
  { name: 'Node.js', role: 'Backend REST Services', level: 'Advanced' },
  { name: 'Express.js', role: 'Middleware & API Routing', level: 'Advanced' },
  { name: 'MongoDB', role: 'Document Database & Aggregations', level: 'Proficient' },
  { name: 'REST APIs', role: 'Contract Design & Integration', level: 'Advanced' },
  { name: 'CSS / Tailwind', role: 'Responsive Styling & Physics', level: 'Advanced' },
  { name: 'Git', role: 'Version Control & Workflows', level: 'Advanced' },
];

const DATA_SKILLS = [
  { name: 'Microsoft Excel', detail: 'Formulas, pivot tables, and structured data handling' },
  { name: 'SQL', detail: 'Relational querying, schema normalization, and joins' },
  { name: 'Data Analytics', detail: 'Extracting actionable insights from complex datasets' },
  { name: 'Firebase', detail: 'NoSQL real-time collections and document management' },
  { name: 'MongoDB', detail: 'Document clustering, indexes, and aggregation pipelines' },
];

const OPS_SKILLS = [
  { title: 'Data Accuracy & Quality Control', desc: 'Validating datasets against strict schema specifications' },
  { title: 'Structured Data Handling', desc: 'Managing JSON, CSV, and tabular data pipelines with zero errors' },
  { title: 'Information Verification', desc: 'Cross-checking multi-source information for consistency and precision' },
  { title: 'Attention to Detail', desc: 'Meticulous review of edge cases in code, data, and workflows' },
  { title: 'Analytical Problem-Solving', desc: 'Deconstructing ambiguous problems into systematic execution steps' },
  { title: 'Task Ownership', desc: 'Taking full accountability for deliverables from start to finish' },
  { title: 'Teamwork & Collaboration', desc: 'Working effectively across distributed engineering and product teams' },
  { title: 'Written & Verbal Communication', desc: 'Authoring clean documentation and communicating technical details clearly' },
];

const CERTIFICATIONS = [
  {
    title: 'AI Agents and Agentic AI with Python and Generative AI',
    issuer: 'Coursera',
    badge: 'Generative AI & Autonomous Agents',
    summary:
      'Mastered the architecture and orchestration of autonomous agent systems, multi-agent frameworks, tool-use calling, and generative AI interfaces with Python.',
  },
  {
    title: 'Spring and Angular Full Stack Developer',
    issuer: 'Infosys Springboard',
    badge: 'Enterprise Full-Stack Architecture',
    summary:
      'Comprehensive enterprise development certification covering Java Spring Boot backend microservices, REST APIs, and responsive Angular frontend engineering.',
  },
  {
    title: 'Python Fundamentals Using Python',
    issuer: 'Infosys',
    badge: 'Core Programming & Data Structures',
    summary:
      'In-depth mastery of Python core algorithms, object-oriented principles, modular architecture, and automated scripting.',
  },
];

export function Skills() {
  const headerRef = useRef<HTMLDivElement>(null);
  const technicalRef = useRef<HTMLElement>(null);
  const dataRef = useRef<HTMLElement>(null);
  const opsRef = useRef<HTMLElement>(null);
  const certificationsRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: false, amount: 0.15 });
  const technicalInView = useInView(technicalRef, { once: false, amount: 0.1 });
  const dataInView = useInView(dataRef, { once: false, amount: 0.1 });
  const opsInView = useInView(opsRef, { once: false, amount: 0.1 });
  const certificationsInView = useInView(certificationsRef, { once: false, amount: 0.1 });
  const ctaInView = useInView(ctaRef, { once: false, amount: 0.2 });

  return (
    <div className="min-h-screen bg-[#09090b] text-white pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={headerRef} data-in={headerInView} className="relative isolate overflow-hidden max-w-3xl mb-16">
          <div className="sk-glow" aria-hidden="true" />
          <div className="relative z-10">
            <div className="mb-3">
              <span className="sk-label text-xs font-mono uppercase font-semibold text-red-300">
                Skills / Credentials
              </span>
              <span className="sk-label-line" aria-hidden="true" />
            </div>
            <div className="sk-mask">
              <h1 className="sk-title text-4xl sm:text-5xl lg:text-6xl font-bold font-heading tracking-tight text-white mb-4">
                Skills & Certifications
              </h1>
            </div>
            <p className="sk-sub text-lg sm:text-xl text-white/70 leading-relaxed">
              Technical toolkit spanning full-stack software development, data analytics, quality control, and verified credentials.
            </p>
          </div>
        </div>

        {/* Section 1: Technical Understanding */}
        <section ref={technicalRef} data-in={technicalInView} className="mb-20">
          <div className="mb-8">
            <div className="text-xs font-mono uppercase tracking-widest text-red-400 font-semibold mb-2">
              Core Languages & Frameworks
            </div>
            <h2 className="text-3xl font-bold font-heading tracking-tight text-white">
              Technical Understanding
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {TECHNICAL_SKILLS.map((tech, index) => (
              <div
                key={tech.name}
                className="sk-pop p-5 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-white/20 transition-all flex flex-col justify-between"
                style={{ '--i': index } as CSSProperties & { '--i': number }}
              >
                <div>
                  <div className="text-xs font-mono text-red-400 mb-1">
                    {tech.level}
                  </div>
                  <h3 className="text-xl font-bold font-heading text-white mb-1">
                    {tech.name}
                  </h3>
                  <p className="text-xs text-white/60">
                    {tech.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 2: Data and Productivity */}
        <section ref={dataRef} data-in={dataInView} className="mb-20">
          <div className="mb-8">
            <div className="text-xs font-mono uppercase tracking-widest text-red-400 font-semibold mb-2">
              Databases & Pipelines
            </div>
            <h2 className="text-3xl font-bold font-heading tracking-tight text-white">
              Data and Productivity
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {DATA_SKILLS.map((item, index) => (
              <div
                key={item.name}
                className="sk-rise p-6 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-white/15 transition-all flex flex-col justify-between"
                style={{ '--i': index } as CSSProperties & { '--i': number }}
              >
                <div>
                  <Database className="sk-draw w-5 h-5 text-amber-400 mb-3" />
                  <h3 className="text-lg font-bold font-heading text-white mb-1">
                    {item.name}
                  </h3>
                  <p className="text-sm text-white/70">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 3: Account Operations-Relevant Skills */}
        <section ref={opsRef} data-in={opsInView} className="mb-20">
          <div className="mb-8">
            <div className="text-xs font-mono uppercase tracking-widest text-red-400 font-semibold mb-2">
              Operations & Reliability
            </div>
            <h2 className="text-3xl font-bold font-heading tracking-tight text-white">
              Account Operations-Relevant Skills
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {OPS_SKILLS.map((ops, index) => (
              <div
                key={ops.title}
                className="sk-rise p-6 rounded-2xl bg-white/[0.02] border border-white/10 flex flex-col justify-between"
                style={{ '--i': index } as CSSProperties & { '--i': number }}
              >
                <div>
                  <ShieldCheck className="sk-draw w-5 h-5 text-emerald-400 mb-3" />
                  <h3 className="text-base font-bold font-heading text-white mb-2">
                    {ops.title}
                  </h3>
                  <p className="text-xs text-white/65 leading-relaxed">
                    {ops.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 4: Verified Certifications */}
        <section ref={certificationsRef} data-in={certificationsInView} className="mb-20">
          <div className="mb-8">
            <div className="text-xs font-mono uppercase tracking-widest text-red-400 font-semibold mb-2">
              Credentials
            </div>
            <h2 className="text-3xl font-bold font-heading tracking-tight text-white">
              Professional Certifications
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {CERTIFICATIONS.map((cert, index) => (
              <div key={cert.title} className="sk-flip-wrap">
                <div
                  className="sk-flip h-full p-8 rounded-3xl bg-gradient-to-b from-white/[0.04] to-black border border-white/10 flex flex-col justify-between shadow-xl"
                  style={{ '--i': index } as CSSProperties & { '--i': number }}
                >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-xs font-mono uppercase px-3 py-1 rounded-full bg-red-500/10 text-red-400 border border-red-500/20">
                      {cert.issuer}
                    </span>
                    <Award className="sk-draw w-5 h-5 text-amber-400" />
                  </div>

                  <h3 className="text-xl font-bold font-heading text-white mb-3">
                    {cert.title}
                  </h3>
                  <div className="text-xs font-mono text-white/50 mb-3">
                    {cert.badge}
                  </div>
                  <p className="text-sm text-white/70 leading-relaxed">
                    {cert.summary}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between text-xs text-white/40 font-mono">
                  <span>Verified Credential</span>
                  <CheckCircle2 className="sk-draw w-4 h-4 text-emerald-400" />
                </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <div ref={ctaRef} data-in={ctaInView} className="sk-cta p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-red-950/20 via-black to-neutral-950 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-bold font-heading text-white mb-1">
              Looking for a dedicated software developer?
            </h3>
            <p className="text-sm text-white/70">
              I am available for full-stack engineering and AI trainer positions.
            </p>
          </div>
          <Link
            to="/contact"
            className="px-6 py-3 rounded-full bg-white text-black font-semibold text-sm hover:bg-neutral-200 transition-colors whitespace-nowrap"
          >
            Connect With Me
          </Link>
        </div>
      </div>
    </div>
  );
}
