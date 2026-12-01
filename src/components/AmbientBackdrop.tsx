import {
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from 'motion/react';

export function AmbientLayers({
  scrollProgress,
}: {
  scrollProgress?: MotionValue<number>;
}) {
  const prefersReducedMotion = useReducedMotion();
  const fallbackProgress = useMotionValue(0);
  const activeProgress = scrollProgress ?? fallbackProgress;

  const orb1Y = useTransform(activeProgress, [0, 1], ['0%', '14%']);
  const orb2Y = useTransform(activeProgress, [0, 1], ['0%', '-18%']);
  const rubyWashOpacity = useTransform(activeProgress, [0, 0.55, 1], [1, 0.6, 0.25]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Top Ruby Velvet Studio Spotlight */}
      <motion.div
        style={prefersReducedMotion ? undefined : { opacity: rubyWashOpacity, y: orb1Y }}
        className="absolute -top-[18%] left-1/2 -translate-x-1/2 w-[120vw] h-[75vh] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(190,24,45,0.34)_0%,rgba(136,19,35,0.16)_42%,transparent_72%)] blur-3xl"
      />

      {/* Secondary Warm Amber-Crimson Rim Glow */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: orb2Y }}
        className="absolute -bottom-[20%] -right-[10%] w-[70vw] h-[70vh] rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.09)_0%,rgba(185,28,28,0.16)_38%,transparent_70%)] blur-3xl"
      />

      {/* Left Deep Crimson Nebula Glow */}
      <div className="absolute top-[28%] -left-[16%] w-[55vw] h-[55vh] rounded-full bg-[radial-gradient(circle,rgba(220,38,38,0.14)_0%,rgba(127,29,29,0.08)_45%,transparent_72%)] blur-3xl" />

      {/* Subtle Architectural Micro-Dot Matrix */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.075) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          maskImage:
            'radial-gradient(ellipse 78% 72% at 50% 45%, black 25%, transparent 90%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 78% 72% at 50% 45%, black 25%, transparent 90%)',
        }}
      />

      {/* Soft Diagonal Studio Highlight */}
      <div className="absolute inset-0 bg-[linear-gradient(125deg,rgba(255,255,255,0.025)_0%,transparent_38%,transparent_65%,rgba(220,38,38,0.04)_100%)]" />

      {/* Cinematic Edge Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_48%,rgba(6,2,4,0.52)_100%)]" />
    </div>
  );
}

export function AmbientBackdrop({
  visibleProgress,
  colorProgress,
}: {
  visibleProgress: MotionValue<number>;
  colorProgress: MotionValue<number>;
}) {
  const opacity = useTransform(visibleProgress, [0.42, 0.65], [0, 1]);
  const backgroundColor = useTransform(
    colorProgress,
    [0, 0.35, 0.72, 1],
    ['#4a0710', '#2b050b', '#140509', '#09090b']
  );

  return (
    <motion.div
      aria-hidden="true"
      style={{ opacity, backgroundColor }}
      className="pointer-events-none fixed inset-0 z-[5] overflow-hidden"
    >
      <AmbientLayers scrollProgress={colorProgress} />
    </motion.div>
  );
}
