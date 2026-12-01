import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { Trophy } from 'lucide-react';

interface Milestone {
  step: string;
  eyebrow: string;
  title: string;
  organization: string;
  description: string;
  footer: string;
  eyebrowClass: string;
  nodeActiveClass: string;
  cardGlowClass: string;
}

const LEADERSHIP_MILESTONES: Milestone[] = [
  {
    step: '01',
    eyebrow: 'Executive Student Leadership',
    title: 'Chairperson, Computer Society',
    organization: 'IEEE Chandigarh University Student Branch',
    description:
      'Held a student leadership position involving collaboration and communication within the student branch. Directed technical initiatives and community building.',
    footer: 'IEEE Student Branch',
    eyebrowClass: 'text-red-400',
    nodeActiveClass: 'border-red-400 bg-red-500/25 text-red-200 shadow-[0_0_24px_rgba(248,113,113,0.55)]',
    cardGlowClass: 'hover:border-red-400/40',
  },
  {
    step: '02',
    eyebrow: 'Club Administration',
    title: 'Secretary',
    organization: 'Sci-Fi Innovation Club, Chandigarh University',
    description:
      'Spearheaded club management, workshops, student technology showcases, and cross-disciplinary innovation projects across the campus.',
    footer: 'Chandigarh University',
    eyebrowClass: 'text-amber-400',
    nodeActiveClass: 'border-amber-400 bg-amber-500/25 text-amber-200 shadow-[0_0_24px_rgba(251,191,36,0.55)]',
    cardGlowClass: 'hover:border-amber-400/40',
  },
  {
    step: '03',
    eyebrow: 'Hackathon Milestone',
    title: 'Technothon 2023',
    organization: 'Finalist among 500+ teams',
    description:
      'Selected as a finalist out of more than 500 competing engineering teams for rapid technical prototyping, innovation, and software problem-solving.',
    footer: 'Competitive Hackathon',
    eyebrowClass: 'text-emerald-400',
    nodeActiveClass: 'border-emerald-400 bg-emerald-500/25 text-emerald-200 shadow-[0_0_24px_rgba(52,211,153,0.55)]',
    cardGlowClass: 'hover:border-emerald-400/40',
  },
];

function MilestoneCardBody({ item }: { item: Milestone }) {
  return (
    <>
      <div>
        <div className={`text-xs font-mono uppercase mb-2 ${item.eyebrowClass}`}>
          {item.eyebrow}
        </div>
        <h3 className="text-xl font-bold font-heading text-white mb-3">
          {item.title}
        </h3>
        <div className="text-sm font-medium text-white/80 mb-3">
          {item.organization}
        </div>
        <p className="text-sm text-white/70 leading-relaxed">
          {item.description}
        </p>
      </div>
      <div className="pt-4 mt-6 border-t border-white/10 flex items-center justify-between text-xs font-mono text-white/40">
        <span>{item.footer}</span>
        <span>Stage {item.step}</span>
      </div>
    </>
  );
}

function DesktopMilestoneCard({
  item,
  progress,
  range,
}: {
  item: Milestone;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0, 1]);
  const y = useTransform(progress, range, [44, 0]);
  const scale = useTransform(progress, range, [0.92, 1]);

  return (
    <motion.article
      style={{ opacity, y, scale }}
      className={`p-8 rounded-3xl bg-white/[0.03] border border-white/10 flex flex-col justify-between transition-colors ${item.cardGlowClass} will-change-transform`}
    >
      <MilestoneCardBody item={item} />
    </motion.article>
  );
}

function DesktopMilestoneNode({
  item,
  progress,
  threshold,
}: {
  item: Milestone;
  progress: MotionValue<number>;
  threshold: number;
}) {
  const activeOpacity = useTransform(progress, [threshold - 0.06, threshold + 0.06], [0, 1]);
  const scale = useTransform(progress, [threshold - 0.06, threshold + 0.06], [0.85, 1.08]);

  return (
    <div className="relative flex flex-col items-center">
      <div className="relative flex items-center justify-center w-10 h-10 rounded-full border border-white/15 bg-[#120609] text-xs font-mono font-bold text-white/40">
        {item.step}
        <motion.div
          style={{ opacity: activeOpacity, scale }}
          className={`absolute inset-0 flex items-center justify-center rounded-full border text-xs font-mono font-bold ${item.nodeActiveClass}`}
        >
          {item.step}
        </motion.div>
      </div>
    </div>
  );
}

export function LeadershipJourney() {
  const containerRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.7', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.65,
  });

  const lineScaleX = useTransform(smoothProgress, [0.14, 0.76], [0, 1]);

  if (prefersReducedMotion) {
    return (
      <section
        id="leadership"
        ref={containerRef}
        className="scroll-mt-20 py-24 px-5 sm:px-8 md:px-12 max-w-7xl mx-auto"
      >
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
          {LEADERSHIP_MILESTONES.map((item) => (
            <article
              key={item.step}
              className="p-8 rounded-3xl bg-white/[0.03] border border-white/10 flex flex-col justify-between"
            >
              <MilestoneCardBody item={item} />
            </article>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      id="leadership"
      ref={containerRef}
      className="scroll-mt-20 md:h-[210vh] relative"
    >
      {/* Desktop Sticky Scroll-Triggered 3-Step Journey */}
      <div className="hidden md:flex sticky top-0 min-h-screen flex-col justify-center py-24 px-8 md:px-12 max-w-7xl mx-auto">
        <div className="max-w-3xl mb-10">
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

        {/* Horizontal Journey Path & Milestone Nodes */}
        <div className="relative mb-8">
          <div className="absolute top-5 left-[calc((100%-4rem)/6)] right-[calc((100%-4rem)/6)] h-0.5 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              style={{ scaleX: lineScaleX }}
              className="h-full w-full origin-left bg-gradient-to-r from-red-500 via-amber-400 to-emerald-400 shadow-[0_0_16px_rgba(251,191,36,0.65)]"
            />
          </div>

          <div className="relative z-10 grid grid-cols-3 gap-8">
            <DesktopMilestoneNode item={LEADERSHIP_MILESTONES[0]} progress={smoothProgress} threshold={0.18} />
            <DesktopMilestoneNode item={LEADERSHIP_MILESTONES[1]} progress={smoothProgress} threshold={0.46} />
            <DesktopMilestoneNode item={LEADERSHIP_MILESTONES[2]} progress={smoothProgress} threshold={0.74} />
          </div>
        </div>

        {/* Cards Appearing One By One Along the Journey */}
        <div className="grid grid-cols-3 gap-8">
          <DesktopMilestoneCard
            item={LEADERSHIP_MILESTONES[0]}
            progress={smoothProgress}
            range={[0.12, 0.3]}
          />
          <DesktopMilestoneCard
            item={LEADERSHIP_MILESTONES[1]}
            progress={smoothProgress}
            range={[0.4, 0.58]}
          />
          <DesktopMilestoneCard
            item={LEADERSHIP_MILESTONES[2]}
            progress={smoothProgress}
            range={[0.66, 0.84]}
          />
        </div>
      </div>

      {/* Mobile Vertical Journey Timeline */}
      <div className="md:hidden py-24 px-5 sm:px-8 max-w-7xl mx-auto">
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

        <div className="relative pl-10 space-y-8 before:absolute before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-gradient-to-b before:from-red-500 before:via-amber-400 before:to-emerald-400/50">
          {LEADERSHIP_MILESTONES.map((item) => (
            <motion.article
              key={item.step}
              initial={{ opacity: 0, x: 24, y: 16 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ type: 'spring', stiffness: 130, damping: 20 }}
              className="relative p-6 rounded-3xl bg-white/[0.03] border border-white/10 flex flex-col justify-between"
            >
              <span
                className={`absolute -left-10 top-6 flex items-center justify-center w-8 h-8 rounded-full border text-[11px] font-mono font-bold ${item.nodeActiveClass}`}
              >
                {item.step}
              </span>
              <MilestoneCardBody item={item} />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
