import { BackgroundVideo } from './BackgroundVideo';
export function Hero() {
  return (
    <section
      id="top"
      className="relative z-[1] h-screen w-full flex flex-col justify-center px-5 sm:px-8 md:px-12 overflow-hidden"
    >
      <BackgroundVideo />

      <div className="relative z-10 w-full max-w-4xl text-left">
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold font-heading leading-tight text-white mb-5">
          V Shree Ishitha
        </h1>
        <p className="text-xl sm:text-2xl text-red-300 font-medium mb-6">
          Software Developer · AI Trainer · Computer Science Undergraduate
        </p>
        <p className="max-w-2xl border-l-2 border-red-500 pl-5 text-lg sm:text-xl leading-relaxed text-white/85">
          Career goal: Build reliable, user-focused software and AI systems by
          applying full-stack development, AI training, and data-quality skills.
        </p>
      </div>
    </section>
  );
}
