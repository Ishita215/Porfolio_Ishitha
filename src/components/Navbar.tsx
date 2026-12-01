import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Terminal } from 'lucide-react';

interface NavItem {
  id: string;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'leadership', label: 'Leadership' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('top');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sectionIds = ['top', 'about', 'experience', 'projects', 'skills', 'leadership', 'contact'];
      const scrollPosition = window.scrollY + 160;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const id = sectionIds[i];
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#350d14]/95 backdrop-blur-md border-b border-white/10 py-3.5 shadow-2xl'
            : 'bg-[#3d1017]/85 backdrop-blur-sm py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo - clicks to scroll to top */}
          <button
            type="button"
            onClick={() => scrollTo('top')}
            className="flex items-center gap-2.5 text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-lg px-1 py-0.5 cursor-pointer"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-red-600 to-amber-500 flex items-center justify-center text-white font-bold shadow-md shadow-red-500/20 group-hover:scale-105 transition-transform">
              <Terminal className="w-4 h-4" />
            </div>
            <div className="flex flex-col">
              <span className="font-heading text-lg sm:text-xl font-bold tracking-tight text-white flex items-center gap-1.5">
                V Shree Ishitha
                <span className="text-red-400 text-xs select-none">✳︎</span>
              </span>
              <span className="text-[10px] uppercase tracking-widest text-white/50 -mt-1 font-mono">
                Software Developer · AI Trainer
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-1 bg-white/[0.05] p-1.5 rounded-full border border-white/10 backdrop-blur-md"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollTo(item.id)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-white text-black font-semibold shadow-sm shadow-white/20'
                      : 'text-white/70 hover:text-white hover:bg-white/[0.08]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Action CTA */}
          <div className="hidden md:flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="inline-flex items-center gap-1.5 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white text-xs sm:text-sm font-medium px-4 py-2 rounded-full transition-all shadow-lg shadow-red-600/25 hover:shadow-red-500/40 hover:scale-[1.02] cursor-pointer"
            >
              <span>Get in touch</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-white/80" />
            </button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-lg bg-white/[0.06] border border-white/10 text-white hover:bg-white/[0.12] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <div
        className={`fixed inset-0 z-40 bg-[#09090b]/95 backdrop-blur-xl transition-all duration-300 md:hidden flex flex-col justify-between p-6 pt-24 ${
          menuOpen
            ? 'opacity-100 pointer-events-auto translate-y-0'
            : 'opacity-0 pointer-events-none -translate-y-4'
        }`}
      >
        <div className="flex flex-col gap-2">
          <p className="text-xs uppercase font-mono tracking-widest text-white/40 px-3 mb-1">
            Slide down to section
          </p>
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollTo(item.id)}
              className="px-4 py-3 rounded-xl text-lg font-medium transition-all flex items-center justify-between text-left text-white/80 hover:bg-white/[0.08] hover:text-white cursor-pointer"
            >
              <span>{item.label}</span>
              <ArrowUpRight className="w-4 h-4 opacity-50" />
            </button>
          ))}
          <button
            type="button"
            onClick={() => scrollTo('contact')}
            className="px-4 py-3 rounded-xl text-lg font-medium transition-all flex items-center justify-between text-left text-white underline underline-offset-4 hover:opacity-75 cursor-pointer"
          >
            <span>Get in touch</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        <div className="pt-6 border-t border-white/10 flex flex-col gap-3">
          <div className="text-xs text-white/50 font-mono">
            Direct Email: <a href="mailto:vsishita215@gmail.com" className="text-white underline">vsishita215@gmail.com</a>
          </div>
          <button
            type="button"
            onClick={() => scrollTo('contact')}
            className="w-full text-center py-3 bg-red-600 hover:bg-red-500 text-white rounded-xl font-medium transition-colors cursor-pointer"
          >
            Contact Ishitha
          </button>
        </div>
      </div>
    </>
  );
}
