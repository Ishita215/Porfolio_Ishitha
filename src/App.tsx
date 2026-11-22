import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ResumeSections } from './components/ResumeSections';
import { Footer } from './components/Footer';

export default function App() {
  const handleScrollTo = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#09090b] text-white selection:bg-red-500 selection:text-white scroll-smooth">
      {/* Upper Navigation Bar */}
      <Navbar />

      {/* Start Page (Hero Section) with interactive scrubber video & pills */}
      <Hero onSelectPill={handleScrollTo} />

      {/* Slide-Down Extended Webpage with all Resume Details */}
      <ResumeSections />

      {/* Comprehensive Footer */}
      <Footer />
    </div>
  );
}
