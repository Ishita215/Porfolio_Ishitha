import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ResumeSections } from './components/ResumeSections';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#09090b] text-white selection:bg-red-500 selection:text-white scroll-smooth">
      {/* Upper Navigation Bar */}
      <Navbar />

      {/* Start Page (Hero Section) with interactive scrubber video & pills */}
      <Hero />

      <div className="relative z-10 bg-gradient-to-b from-[#240d13]/85 via-[#12090c]/90 to-[#09090b]/95 text-left">
        {/* Slide-Down Extended Webpage with all Resume Details */}
        <ResumeSections />

        {/* Comprehensive Footer */}
        <Footer />
      </div>
    </div>
  );
}
