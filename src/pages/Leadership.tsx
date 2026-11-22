import { Link } from 'react-router-dom';
import {
  Award,
  Users,
  Trophy,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Target,
  Compass,
} from 'lucide-react';

const LEADERSHIP_ROLES = [
  {
    title: 'Chairperson — Computer Society',
    organization: 'IEEE Chandigarh University Student Branch',
    period: 'Student Leadership',
    badge: 'Executive Leadership',
    icon: Users,
    summary:
      'Held a student leadership position involving active collaboration, community coordination, and communication within the IEEE Chandigarh University student branch.',
    highlights: [
      'Spearheaded technical workshops, hackathons, and technical discussions across university student cohorts.',
      'Fostered collaborative engineering initiatives among student peers and faculty mentors.',
      'Promoted professional growth, research, and technical literacy within the IEEE student community.',
    ],
  },
  {
    title: 'Secretary',
    organization: 'Sci-Fi Innovation Club, Chandigarh University',
    period: 'Student Leadership',
    badge: 'Operations & Innovation',
    icon: Compass,
    summary:
      'Directed club operations, technical project showcases, and student community engagements focused on futuristic technology and software prototyping.',
    highlights: [
      'Organized technical exhibitions, project demonstrations, and knowledge-sharing sessions.',
      'Managed cross-functional student teams and coordinated club schedules, communications, and resources.',
      'Facilitated ideation sprints and technology showcases for university students.',
    ],
  },
];

const ACHIEVEMENTS = [
  {
    title: 'Technothon 2023 — Finalist',
    organization: 'Chandigarh University',
    year: '2023',
    badge: 'Hackathon Finalist',
    icon: Trophy,
    stat: 'Top 500+ Teams',
    description:
      'Selected as a distinguished finalist among 500+ competing engineering teams for innovative software architecture, rapid prototyping, and effective problem-solving.',
    takeaways: [
      'Engineered an end-to-end solution under intense hackathon time constraints.',
      'Demonstrated high adaptability, analytical problem-solving, and team coordination.',
      'Presented technical demo to judging panel of senior engineering mentors.',
    ],
  },
];

export function Leadership() {
  return (
    <div className="min-h-screen bg-[#09090b] text-white pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-xs font-mono text-red-400 mb-4">
            <Award className="w-3.5 h-3.5" />
            <span>Campus Leadership & Recognition</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading tracking-tight text-white mb-4">
            Leadership & Achievements
          </h1>
          <p className="text-lg sm:text-xl text-white/70 leading-relaxed">
            Proven track record of initiative in student technology chapters, team collaboration, and competitive engineering hackathons.
          </p>
        </div>

        {/* Leadership Positions */}
        <section className="mb-20">
          <div className="mb-8">
            <div className="text-xs font-mono uppercase tracking-widest text-red-400 font-semibold mb-2">
              Organizational Leadership
            </div>
            <h2 className="text-3xl font-bold font-heading tracking-tight text-white">
              Student Leadership Roles
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {LEADERSHIP_ROLES.map((role) => {
              const Icon = role.icon;
              return (
                <div
                  key={role.title}
                  className="p-8 sm:p-10 rounded-3xl bg-white/[0.03] border border-white/10 hover:border-white/20 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="text-xs font-mono uppercase px-3 py-1 rounded-full bg-red-500/10 text-red-400 border border-red-500/20">
                        {role.badge}
                      </span>
                      <span className="text-xs font-mono text-white/50">
                        {role.period}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-red-400">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="text-2xl font-bold font-heading text-white">
                        {role.title}
                      </h3>
                    </div>

                    <div className="text-sm font-medium text-white/70 mb-4">
                      {role.organization}
                    </div>

                    <p className="text-sm text-white/80 leading-relaxed mb-6">
                      {role.summary}
                    </p>

                    <ul className="space-y-2.5 text-sm text-white/75">
                      {role.highlights.map((h, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-6 mt-6 border-t border-white/10 text-xs font-mono text-white/40">
                    Chandigarh University · Student Governance
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Hackathon Achievement */}
        <section className="mb-20">
          <div className="mb-8">
            <div className="text-xs font-mono uppercase tracking-widest text-red-400 font-semibold mb-2">
              Competitive Milestones
            </div>
            <h2 className="text-3xl font-bold font-heading tracking-tight text-white">
              Hackathons & Honors
            </h2>
          </div>

          <div className="space-y-8">
            {ACHIEVEMENTS.map((item) => (
              <div
                key={item.title}
                className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-amber-950/20 via-black to-neutral-950 border border-amber-500/20 shadow-2xl"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-white/10">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                      <Trophy className="w-7 h-7" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-mono uppercase px-3 py-1 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/20">
                          {item.badge}
                        </span>
                        <span className="text-xs font-mono text-white/50">{item.year}</span>
                      </div>
                      <h3 className="text-3xl font-bold font-heading text-white">
                        {item.title}
                      </h3>
                      <div className="text-sm text-white/70">
                        {item.organization}
                      </div>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10 text-center shrink-0">
                    <div className="text-2xl font-bold font-heading text-amber-400">
                      500+
                    </div>
                    <div className="text-xs font-mono text-white/60">
                      Competing Teams
                    </div>
                  </div>
                </div>

                <div className="pt-6">
                  <p className="text-base text-white/85 leading-relaxed mb-6">
                    {item.description}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {item.takeaways.map((point, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-xl bg-white/[0.02] border border-white/5 text-xs text-white/75 leading-relaxed flex items-start gap-2"
                      >
                        <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-red-950/20 via-black to-neutral-950 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-bold font-heading text-white mb-1">
              Want to collaborate or discuss an initiative?
            </h3>
            <p className="text-sm text-white/70">
              I bring leadership, accountability, and strong communication to every project.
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
