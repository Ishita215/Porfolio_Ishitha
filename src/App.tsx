import { useRef } from 'react';
import { MotionConfig, useScroll } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { RocketTransition } from './components/RocketTransition';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { ResumeSections } from './components/ResumeSections';
import { Footer } from './components/Footer';

export default function App() {
  const rocketRef = useRef<HTMLDivElement>(null);
  const resumeRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: rocketProgress } = useScroll({
    target: rocketRef,
    offset: ['start start', 'end end'],
  });

  const { scrollYProgress: resumeProgress } = useScroll({
    target: resumeRef,
    offset: ['start start', 'end end'],
  });

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen portfolio-root text-white selection:bg-red-500 selection:text-white scroll-smooth">
        {/* Upper Navigation Bar */}
        <Navbar />

        {/* Single Continuous Ruby-Obsidian Studio Backdrop (Zero Section Seams) */}
        <AmbientBackdrop
          visibleProgress={rocketProgress}
          colorProgress={resumeProgress}
        />

        {/* Start Page (Hero Section) with interactive scrubber video */}
        <Hero />

        {/* Scroll-Driven Rocket Launch Transition into About Me */}
        <div ref={rocketRef}>
          <RocketTransition />
        </div>

        <div ref={resumeRef} className="relative z-10 bg-[#75140c] text-left">
          {/* Slide-Down Extended Webpage with all Resume Details */}
          <ResumeSections />

          {/* Comprehensive Footer */}
          <Footer />
        </div>
      </div>
    </MotionConfig>
  );
}
