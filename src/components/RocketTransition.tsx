import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { AmbientLayers } from './AmbientBackdrop';

interface StarSpec {
  id: number;
  x: string;
  y: string;
  size: number;
  opacity: number;
  layer: 1 | 2;
  delay: number;
}

const STARS: StarSpec[] = [
  { id: 1, x: '7%', y: '16%', size: 2, opacity: 0.7, layer: 1, delay: 0 },
  { id: 2, x: '15%', y: '36%', size: 2.5, opacity: 0.85, layer: 2, delay: 0.4 },
  { id: 3, x: '21%', y: '74%', size: 2, opacity: 0.55, layer: 1, delay: 0.8 },
  { id: 4, x: '28%', y: '22%', size: 2.5, opacity: 0.8, layer: 2, delay: 0.2 },
  { id: 5, x: '36%', y: '58%', size: 1.5, opacity: 0.5, layer: 1, delay: 1.1 },
  { id: 6, x: '43%', y: '14%', size: 3, opacity: 0.9, layer: 2, delay: 0.6 },
  { id: 7, x: '49%', y: '82%', size: 2, opacity: 0.6, layer: 1, delay: 1.4 },
  { id: 8, x: '55%', y: '28%', size: 2, opacity: 0.7, layer: 1, delay: 0.3 },
  { id: 9, x: '61%', y: '64%', size: 2.5, opacity: 0.85, layer: 2, delay: 0.9 },
  { id: 10, x: '67%', y: '18%', size: 2, opacity: 0.65, layer: 1, delay: 1.2 },
  { id: 11, x: '73%', y: '44%', size: 2.5, opacity: 0.8, layer: 2, delay: 0.5 },
  { id: 12, x: '79%', y: '76%', size: 1.8, opacity: 0.55, layer: 1, delay: 1.5 },
  { id: 13, x: '85%', y: '24%', size: 3, opacity: 0.9, layer: 2, delay: 0.1 },
  { id: 14, x: '91%', y: '56%', size: 2, opacity: 0.7, layer: 1, delay: 0.7 },
  { id: 15, x: '94%', y: '34%', size: 2.2, opacity: 0.8, layer: 2, delay: 1.3 },
  { id: 16, x: '12%', y: '62%', size: 1.8, opacity: 0.6, layer: 2, delay: 1.0 },
  { id: 17, x: '33%', y: '86%', size: 2.2, opacity: 0.75, layer: 2, delay: 0.35 },
  { id: 18, x: '87%', y: '84%', size: 2, opacity: 0.65, layer: 1, delay: 0.85 },
];

const LIGHT_MOTES = [
  { id: 1, x: '18%', y: '67%', size: 8 },
  { id: 2, x: '31%', y: '59%', size: 10 },
  { id: 3, x: '45%', y: '51%', size: 12 },
  { id: 4, x: '58%', y: '43%', size: 9 },
  { id: 5, x: '72%', y: '35%', size: 11 },
  { id: 6, x: '85%', y: '27%', size: 7 },
];

function AboutContent({ className = '' }: { className?: string }) {
  return (
    <div className={`w-full max-w-7xl mx-auto px-5 sm:px-8 md:px-12 ${className}`}>
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.2fr)_minmax(16rem,0.8fr)] items-center gap-8 lg:gap-16">
        <div className="w-full max-w-3xl">
          <h2 className="text-3xl sm:text-5xl font-bold font-heading tracking-tight text-white mb-6">
            About me
          </h2>

          <div className="p-6 sm:p-8 lg:p-9 rounded-3xl bg-white/4 border border-white/15 shadow-[0_24px_80px_rgba(0,0,0,0.22)]">
            <p className="text-white/85 leading-relaxed text-base sm:text-lg">
              Hi, I am Ishitha, a Computer Science undergraduate with hands-on experience in software development, AI training, code review, data processing, and quality control. Skilled in working with structured data, checking information for accuracy, developing and integrating REST APIs, and collaborating across technical projects. I bring strong written and verbal communication, analytical problem-solving, attention to detail, and a thorough approach to completing work. I am interested in applying a technical foundation and an ownership mindset to client account operations, documentation, data accuracy, and stakeholder coordination.
            </p>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <img
            src="/assets/ishitha-portrait.png"
            alt="Ishitha speaking at a podium"
            className="w-56 h-56 sm:w-72 sm:h-72 lg:w-88 lg:h-88 rounded-full border border-white/25 object-cover object-center shadow-[0_24px_80px_rgba(0,0,0,0.3)]"
          />
        </div>
      </div>
    </div>
  );
}

export function RocketTransition() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.65', 'end end'],
  });

  // Gentle spring for liquid-smooth scroll response across mouse wheels and trackpads
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 105,
    damping: 24,
    mass: 0.7,
    restDelta: 0.0005,
  });

  // 1. Sky & parallax stars while rocket crosses
  const skyOpacity = useTransform(smoothProgress, [0, 0.14, 0.68, 0.85], [0, 1, 1, 0]);
  const starLayer1X = useTransform(smoothProgress, [0.05, 0.75], ['0vw', '-6vw']);
  const starLayer2X = useTransform(smoothProgress, [0.05, 0.75], ['0vw', '-12vw']);
  const starLayer1Y = useTransform(smoothProgress, [0.05, 0.75], ['0vh', '8vh']);
  const starLayer2Y = useTransform(smoothProgress, [0.05, 0.75], ['0vh', '16vh']);

  // 2. Rocket sweeps in from offscreen left (-10vw, 80vh) and exits offscreen right (114vw, 20vh)
  const rocketX = useTransform(
    smoothProgress,
    [0.12, 0.25, 0.38, 0.51, 0.64],
    ['-10vw', '16.4vw', '46.8vw', '79.7vw', '114vw']
  );
  const rocketY = useTransform(
    smoothProgress,
    [0.12, 0.25, 0.38, 0.51, 0.64],
    ['80vh', '67vh', '50.5vh', '33.5vh', '20vh']
  );
  const rocketRotate = useTransform(
    smoothProgress,
    [0.12, 0.25, 0.38, 0.51, 0.64],
    [74, 66, 62, 67, 74]
  );
  const rocketScale = useTransform(
    smoothProgress,
    [0.12, 0.32, 0.48, 0.64],
    [0.85, 1.12, 1.15, 0.92]
  );
  const rocketOpacity = useTransform(smoothProgress, [0.11, 0.18, 0.58, 0.65], [0, 1, 1, 0]);

  // "Bringing ideas to life" text floating cleanly on top of the rocket's flight path
  const rocketTitleOpacity = useTransform(smoothProgress, [0.16, 0.28, 0.46, 0.58], [0, 1, 1, 0]);
  const rocketTitleY = useTransform(smoothProgress, [0.16, 0.36, 0.58], [20, 0, -14]);
  const rocketTitleScale = useTransform(smoothProgress, [0.16, 0.36, 0.58], [0.95, 1, 1.04]);

  // 3. Luminous light ribbon left behind by the rocket
  const flameScaleY = useTransform(smoothProgress, [0.12, 0.32, 0.52, 0.64], [0.7, 1.35, 1.55, 1.1]);
  const trailProgress = useTransform(smoothProgress, [0.15, 0.67], [0, 1]);
  const trailOpacity = useTransform(smoothProgress, [0.14, 0.22, 0.58, 0.74], [0, 0.95, 0.85, 0]);

  // 4. Residual light bloom expanding across the screen, out of which About Me materializes
  const lightBloomScale = useTransform(smoothProgress, [0.36, 0.62, 0.88], [0.2, 1.4, 2.7]);
  const lightBloomOpacity = useTransform(smoothProgress, [0.34, 0.56, 0.72, 0.92], [0, 0.92, 0.85, 0]);
  const motesOpacity = useTransform(smoothProgress, [0.24, 0.44, 0.66, 0.8], [0, 0.9, 0.65, 0]);
  const motesY = useTransform(smoothProgress, [0.24, 0.8], ['10px', '-22px']);

  // 5. About Me & Summary emerge IN PLACE directly out of the glowing light
  //    while skyOpacity fades cleanly to reveal the single shared AmbientBackdrop below
  const aboutOpacity = useTransform(smoothProgress, [0.58, 0.84], [0, 1]);
  const aboutScale = useTransform(smoothProgress, [0.58, 0.86], [0.94, 1]);
  const aboutBlur = useTransform(smoothProgress, [0.58, 0.82], ['blur(12px)', 'blur(0px)']);

  if (prefersReducedMotion) {
    return (
      <section
        id="about"
        ref={containerRef}
        className="relative z-10 scroll-mt-20 bg-[#75140c] py-24 overflow-hidden"
      >
        <AmbientLayers />
        <div className="relative z-10">
          <AboutContent />
        </div>
      </section>
    );
  }

  return (
    <section
      ref={containerRef}
      aria-label="Rocket transition into About me"
      className="relative z-10 h-[230vh] w-full"
    >
      {/* Anchor target for Navbar (#about) positioned right where About Me finishes emerging */}
      <div id="about" className="absolute top-[112vh] inset-x-0 h-px pointer-events-none" />

      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Soft gradient seam over Hero background video before sticky locks */}
        <motion.div
          style={{ opacity: skyOpacity }}
          className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-transparent via-[#31050c]/65 to-[#160308]"
        />

        {/* Deep Crimson Twilight Sky */}
        <motion.div
          style={{ opacity: skyOpacity }}
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_55%_45%,#520813_0%,#1f040a_52%,#0c0205_100%)]"
        />

        {/* Parallax Starfield */}
        <motion.div
          style={{ x: starLayer1X, y: starLayer1Y, opacity: skyOpacity }}
          className="pointer-events-none absolute inset-0"
        >
          {STARS.filter((s) => s.layer === 1).map((star) => (
            <span
              key={star.id}
              className="absolute rounded-full bg-white animate-pulse"
              style={{
                left: star.x,
                top: star.y,
                width: `${star.size}px`,
                height: `${star.size}px`,
                opacity: star.opacity,
                animationDelay: `${star.delay}s`,
                boxShadow: '0 0 8px rgba(255, 225, 225, 0.75)',
              }}
            />
          ))}
        </motion.div>

        <motion.div
          style={{ x: starLayer2X, y: starLayer2Y, opacity: skyOpacity }}
          className="pointer-events-none absolute inset-0"
        >
          {STARS.filter((s) => s.layer === 2).map((star) => (
            <span
              key={star.id}
              className="absolute rounded-full bg-amber-100 animate-pulse"
              style={{
                left: star.x,
                top: star.y,
                width: `${star.size}px`,
                height: `${star.size}px`,
                opacity: star.opacity,
                animationDelay: `${star.delay}s`,
                boxShadow: '0 0 12px rgba(251, 191, 36, 0.7)',
              }}
            />
          ))}
        </motion.div>

        {/* "Bringing ideas to life" floating on top of the rocket */}
        <motion.div
          style={{
            opacity: rocketTitleOpacity,
            y: rocketTitleY,
            scale: rocketTitleScale,
          }}
          className="pointer-events-none absolute inset-x-0 top-[24%] sm:top-[26%] z-10 flex justify-center px-6 text-center"
        >
          <p className="font-heading text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white drop-shadow-[0_0_28px_rgba(251,191,36,0.45)]">
            Bringing ideas to <span className="text-amber-300">life</span>
          </p>
        </motion.div>

        {/* Sweeping Ribbon of Light Left Behind by the Rocket */}
        <motion.svg
          viewBox="0 0 1000 1000"
          preserveAspectRatio="none"
          style={{ opacity: trailOpacity }}
          className="pointer-events-none absolute inset-0 w-full h-full"
        >
          <defs>
            <linearGradient id="lightWakeAura" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#dc2626" stopOpacity="0" />
              <stop offset="30%" stopColor="#f97316" stopOpacity="0.45" />
              <stop offset="70%" stopColor="#fde047" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="1" />
            </linearGradient>
            <linearGradient id="lightWakeCore" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ef4444" stopOpacity="0" />
              <stop offset="45%" stopColor="#fbbf24" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="1" />
            </linearGradient>
            <filter id="lightWakeBlur" x="-25%" y="-25%" width="150%" height="150%">
              <feGaussianBlur stdDeviation="14" />
            </filter>
          </defs>

          <motion.path
            d="M -100 800 C 220 670, 680 350, 1140 200"
            fill="none"
            stroke="url(#lightWakeAura)"
            strokeWidth="32"
            strokeLinecap="round"
            filter="url(#lightWakeBlur)"
            style={{ pathLength: trailProgress }}
          />
          <motion.path
            d="M -100 800 C 220 670, 680 350, 1140 200"
            fill="none"
            stroke="url(#lightWakeCore)"
            strokeWidth="4.5"
            strokeLinecap="round"
            style={{ pathLength: trailProgress }}
          />
        </motion.svg>

        {/* Lingering Stardust Motes Along the Light Wake */}
        <motion.div
          style={{ opacity: motesOpacity, y: motesY }}
          className="pointer-events-none absolute inset-0"
        >
          {LIGHT_MOTES.map((mote) => (
            <span
              key={mote.id}
              className="absolute rounded-full bg-amber-200/80 blur-[2px]"
              style={{
                left: mote.x,
                top: mote.y,
                width: `${mote.size}px`,
                height: `${mote.size}px`,
                boxShadow: '0 0 22px 6px rgba(251, 191, 36, 0.55)',
              }}
            />
          ))}
        </motion.div>

        {/* Custom Rocket Craft Sweeping Across the Screen */}
        <motion.div
          style={{
            x: rocketX,
            y: rocketY,
            rotate: rocketRotate,
            scale: rocketScale,
            opacity: rocketOpacity,
          }}
          className="pointer-events-none absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 will-change-transform drop-shadow-[0_0_32px_rgba(251,191,36,0.75)]"
        >
          <div className="relative flex flex-col items-center">
            <svg
              width="86"
              height="136"
              viewBox="0 0 86 136"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="overflow-visible"
            >
              <defs>
                <linearGradient id="hullGrad" x1="20" y1="10" x2="66" y2="105" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="55%" stopColor="#e4e4e7" />
                  <stop offset="100%" stopColor="#a1a1aa" />
                </linearGradient>
                <linearGradient id="noseGrad" x1="43" y1="4" x2="43" y2="38" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#ef4444" />
                  <stop offset="100%" stopColor="#991b1b" />
                </linearGradient>
                <linearGradient id="finGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#dc2626" />
                  <stop offset="100%" stopColor="#7f1d1d" />
                </linearGradient>
                <radialGradient id="windowGrad" cx="50%" cy="40%" r="55%">
                  <stop offset="0%" stopColor="#fef08a" />
                  <stop offset="55%" stopColor="#fb923c" />
                  <stop offset="100%" stopColor="#7c2d12" />
                </radialGradient>
              </defs>

              <path d="M27 72 L7 104 L26 98 Z" fill="url(#finGrad)" />
              <path d="M59 72 L79 104 L60 98 Z" fill="url(#finGrad)" />
              <path d="M43 76 L39 108 L47 108 Z" fill="#991b1b" />

              <path
                d="M43 6 C57 24, 62 56, 58 96 L28 96 C24 56, 29 24, 43 6 Z"
                fill="url(#hullGrad)"
              />
              <path
                d="M43 6 C50.5 16, 55.5 27, 57.8 36 L28.2 36 C30.5 27, 35.5 16, 43 6 Z"
                fill="url(#noseGrad)"
              />
              <path d="M30.5 84 L55.5 84 L56.5 91 L29.5 91 Z" fill="#dc2626" />

              <circle cx="43" cy="54" r="10.5" fill="#27272a" stroke="#f4f4f5" strokeWidth="2" />
              <circle cx="43" cy="54" r="7.5" fill="url(#windowGrad)" />
              <ellipse cx="40.5" cy="51.5" rx="2.5" ry="1.5" fill="#ffffff" fillOpacity="0.85" />

              <path d="M32 96 L54 96 L58 106 L28 106 Z" fill="#3f3f46" />
              <path d="M34 106 L52 106 L50 110 L36 110 Z" fill="#18181b" />
            </svg>

            <motion.div
              style={{ scaleY: flameScaleY }}
              className="origin-top -mt-7 flex flex-col items-center"
            >
              <motion.div
                animate={{ scaleY: [0.92, 1.12, 0.96], opacity: [0.9, 1, 0.92] }}
                transition={{ duration: 0.22, repeat: Infinity, ease: 'easeInOut' }}
                className="w-7 h-20 rounded-b-full bg-gradient-to-b from-amber-200 via-orange-500 to-transparent blur-[1px]"
              />
              <motion.div
                animate={{ scaleY: [0.85, 1.18, 0.9] }}
                transition={{ duration: 0.16, repeat: Infinity, ease: 'easeInOut' }}
                className="-mt-20 w-3.5 h-12 rounded-b-full bg-gradient-to-b from-white via-amber-200 to-transparent"
              />
            </motion.div>
          </div>
        </motion.div>

        {/* Expanding Radiant Light Bloom Out of Which About Me Emerges */}
        <motion.div
          style={{ scale: lightBloomScale, opacity: lightBloomOpacity }}
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[56vmax] h-[56vmax] rounded-full bg-[radial-gradient(circle,rgba(255,251,235,0.92)_0%,rgba(253,186,116,0.68)_24%,rgba(220,38,38,0.42)_52%,transparent_75%)] blur-2xl"
        />

        <motion.div
          style={{ opacity: aboutOpacity }}
          className="pointer-events-none absolute inset-0 z-10 bg-[#75140c]"
        />

        {/* About Me & Professional Summary Emerging In-Place Out of the Light */}
        <motion.div
          style={{
            opacity: aboutOpacity,
            scale: aboutScale,
            filter: aboutBlur,
          }}
          className="relative z-20 flex h-full w-full flex-col justify-center pt-20 pb-8 will-change-transform"
        >
          <AboutContent />
        </motion.div>
      </div>
    </section>
  );
}
