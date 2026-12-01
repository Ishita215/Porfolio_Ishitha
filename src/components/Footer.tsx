import { Terminal, Mail, Phone, MapPin, Github, Linkedin, ExternalLink, ArrowUp } from 'lucide-react';

export function Footer() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative bg-transparent text-white border-t border-white/10 pt-16 pb-12 overflow-hidden">
      {/* Background glow accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-24 bg-red-600/10 blur-3xl pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          {/* Col 1 & 2: Brand & Bio */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <button
              type="button"
              onClick={() => scrollTo('top')}
              className="flex items-center gap-2.5 text-left cursor-pointer group self-start"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-red-600 to-amber-500 flex items-center justify-center text-white font-bold shadow-md shadow-red-500/20 group-hover:scale-105 transition-transform">
                <Terminal className="w-4 h-4" />
              </div>
              <span className="font-heading text-xl font-bold tracking-tight text-white flex items-center gap-1.5">
                V Shree Ishitha
                <span className="text-red-400 text-xs">✳︎</span>
              </span>
            </button>

            <p className="text-white/65 text-sm leading-relaxed max-w-sm">
              Computer Science undergraduate at Chandigarh University with hands-on experience in full-stack software development, AI training, data quality control, and REST APIs.
            </p>

            <div className="flex items-center gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Available for Software Engineering & AI Roles
              </span>
            </div>

            <div className="mt-2 text-xs font-mono text-white/40 flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10">MERN Stack</span>
              <span>MongoDB · Express · React · Node</span>
            </div>
          </div>

          {/* Col 3: Slide-down Navigation */}
          <div>
            <h4 className="text-xs uppercase font-mono tracking-widest text-white/50 mb-4 font-semibold">
              Sections
            </h4>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('top')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Start Page (Hero)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('about')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  About & Education
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('experience')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Work Experience
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('projects')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Featured Projects
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('skills')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Skills & Certifications
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('leadership')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Leadership & Honors
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('contact')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Get in Touch
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Featured Projects */}
          <div>
            <h4 className="text-xs uppercase font-mono tracking-widest text-white/50 mb-4 font-semibold">
              Featured Work
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('projects')}
                  className="group block text-left cursor-pointer"
                >
                  <div className="text-white group-hover:text-red-400 transition-colors font-medium">
                    ANONYTALK
                  </div>
                  <div className="text-xs text-white/50">
                    Anonymous Communication Platform · React, Node, Firebase
                  </div>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('projects')}
                  className="group block text-left cursor-pointer"
                >
                  <div className="text-white group-hover:text-red-400 transition-colors font-medium">
                    CHATTRIX
                  </div>
                  <div className="text-xs text-white/50">
                    Real-Time Chat Application · MERN Stack
                  </div>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('experience')}
                  className="group block text-left cursor-pointer"
                >
                  <div className="text-white group-hover:text-red-400 transition-colors font-medium">
                    Invisible Technologies
                  </div>
                  <div className="text-xs text-white/50">
                    AI Trainer – Software Development · +80% Engagement
                  </div>
                </button>
              </li>
            </ul>
          </div>

          {/* Col 5: Direct Contact */}
          <div>
            <h4 className="text-xs uppercase font-mono tracking-widest text-white/50 mb-4 font-semibold">
              Connect
            </h4>
            <div className="space-y-2.5 text-sm text-white/70">
              <a
                href="mailto:vsishita215@gmail.com"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-red-400 shrink-0" />
                <span className="truncate">vsishita215@gmail.com</span>
              </a>
              <a
                href="tel:+919390218260"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>+91 9390218260</span>
              </a>
              <div className="flex items-center gap-2 text-white/50">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Chandigarh, India · Remote</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5 mt-5">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Profile"
                className="p-2 rounded-lg bg-white/5 border border-white/10 text-white/70 hover:text-white hover:bg-white/10 transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2 rounded-lg bg-white/5 border border-white/10 text-white/70 hover:text-white hover:bg-white/10 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => scrollTo('contact')}
                aria-label="Contact Ishitha"
                className="p-2 rounded-lg bg-white/5 border border-white/10 text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <div>
            © {new Date().getFullYear()} V Shree Ishitha. All resume details presented in a single slide-down experience.
          </div>
          <button
            type="button"
            onClick={() => scrollTo('top')}
            className="inline-flex items-center gap-1.5 text-white/60 hover:text-white transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
