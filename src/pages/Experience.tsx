import { Link } from 'react-router-dom';
import {
  Briefcase,
  TrendingUp,
  CheckCircle2,
  Brain,
  Code2,
  FileCheck2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';

const HIGHLIGHTS = [
  {
    title: 'Code Authoring & Technical Review',
    desc: 'Wrote and reviewed Python, JavaScript, and C++ code for data processing and tool scripts, adhering strictly to technical requirements and structured data standards.',
    icon: Code2,
  },
  {
    title: 'Quality Control & Data Verification',
    desc: 'Applied meticulous quality-control checks to detect data inaccuracies and anomalies, improving the overall reliability of model-training inputs.',
    icon: FileCheck2,
  },
  {
    title: '+80% User Engagement Surge',
    desc: 'Contributed directly to an enterprise AI deployment reported to have increased end-user engagement by 80%.',
    icon: TrendingUp,
  },
];

const SKILLS_USED = [
  'Python',
  'JavaScript',
  'C++',
  'Data Quality Control',
  'Tool Scripting',
  'Model Training Reliability',
  'Structured Data Handling',
  'Technical Code Review',
  'Remote Asynchronous Collaboration',
];

export function Experience() {
  return (
    <div className="min-h-screen bg-[#09090b] text-white pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-xs font-mono text-red-400 mb-4">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Career & Industry Experience</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading tracking-tight text-white mb-4">
            Professional Experience
          </h1>
          <p className="text-lg sm:text-xl text-white/70 leading-relaxed">
            Bridging software engineering, artificial intelligence training, rigorous code review, and quality control.
          </p>
        </div>

        {/* Featured Experience Card */}
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/10 mb-16 shadow-2xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-white/10">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-xs font-mono uppercase px-3 py-1 rounded-full bg-red-500/15 text-red-400 border border-red-500/25">
                  Professional Experience
                </span>
                <span className="text-xs font-mono text-white/50">
                  Mar 2026 – Aug 2026
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold font-heading text-white">
                AI Trainer – Software Development
              </h2>
              <div className="text-lg text-white/70 font-medium mt-1">
                Invisible Technologies · <span className="text-emerald-400">Remote</span>
              </div>
            </div>

            {/* Impact Metric Callout */}
            <div className="p-5 rounded-2xl bg-gradient-to-tr from-emerald-500/20 to-emerald-950/40 border border-emerald-500/30 flex items-center gap-4 shrink-0">
              <div className="text-3xl sm:text-4xl font-bold font-heading text-emerald-400">
                +80%
              </div>
              <div className="text-xs font-mono text-white/80 max-w-[140px] leading-snug">
                Reported increase in user engagement for AI deployment
              </div>
            </div>
          </div>

          {/* Core Responsibilities */}
          <div className="py-8 border-b border-white/10">
            <h3 className="text-sm font-mono uppercase tracking-wider text-white/50 mb-4 font-semibold">
              Key Contributions & Responsibilities
            </h3>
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

          {/* Deep Dive Pillars */}
          <div className="pt-8">
            <h3 className="text-sm font-mono uppercase tracking-wider text-white/50 mb-6 font-semibold">
              Impact Pillars
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {HIGHLIGHTS.map((h) => {
                const Icon = h.icon;
                return (
                  <div
                    key={h.title}
                    className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white mb-4">
                        <Icon className="w-5 h-5 text-red-400" />
                      </div>
                      <h4 className="text-base font-bold text-white mb-2">
                        {h.title}
                      </h4>
                      <p className="text-sm text-white/70 leading-relaxed">
                        {h.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Tech Stack Pills */}
          <div className="pt-8 mt-8 border-t border-white/10">
            <div className="text-xs font-mono uppercase tracking-wider text-white/50 mb-3 font-semibold">
              Technologies & Methodologies
            </div>
            <div className="flex flex-wrap gap-2">
              {SKILLS_USED.map((skill) => (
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

        {/* CTA Banner */}
        <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-red-950/20 via-black to-neutral-950 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-bold font-heading text-white mb-1">
              Interested in my experience?
            </h3>
            <p className="text-sm text-white/70">
              Check out my projects or get in touch for software engineering and AI training roles.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/projects"
              className="px-5 py-2.5 rounded-full bg-white text-black font-semibold text-sm hover:bg-neutral-200 transition-colors"
            >
              Explore Projects
            </Link>
            <Link
              to="/contact"
              className="px-5 py-2.5 rounded-full bg-white/10 border border-white/20 text-white font-medium text-sm hover:bg-white/15 transition-colors"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
