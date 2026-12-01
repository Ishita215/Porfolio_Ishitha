import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ResumeSections } from './components/ResumeSections';
import { Footer } from './components/Footer';

export default function App() {
  const resumeRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: resumeRef,
    offset: ['start start', 'end end'],
  });
  const resumeBackground = useTransform(scrollYProgress, [0, 1], ['#8b0b12', '#09090b']);

  return (
    <div className="relative min-h-screen portfolio-root text-white selection:bg-red-500 selection:text-white scroll-smooth">
      {/* Upper Navigation Bar */}
      <Navbar />

      {/* Start Page (Hero Section) with interactive scrubber video & pills */}
      <Hero />

      <motion.div
        ref={resumeRef}
        className="relative z-10 text-left"
        style={{ backgroundColor: resumeBackground }}
      >
        {/* Slide-Down Extended Webpage with all Resume Details */}
        <ResumeSections />

        {/* Comprehensive Footer */}
        <Footer />
      </motion.div>
    </div>
  );
}
