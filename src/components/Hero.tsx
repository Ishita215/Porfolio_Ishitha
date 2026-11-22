import { useEffect, useState } from 'react';
import { useTypewriter } from '../hooks/useTypewriter';
import { BackgroundVideo } from './BackgroundVideo';
import { ChevronDown, Check, Copy } from 'lucide-react';

interface HeroProps {
  onSelectPill: (sectionId: string) => void;
}

const HERO_PROMPT =
  'Glad you stopped by. I build responsive web platforms, train AI models, and solve complex problems. What are we building together?';

const ACTION_PILLS: { id: string; label: string }[] = [
  { id: 'projects', label: 'Explore Projects' },
  { id: 'experience', label: 'AI & Dev Experience' },
  { id: 'skills', label: 'Technical Skills' },
  { id: 'leadership', label: 'Leadership & Honors' },
  { id: 'contact', label: 'Send a Message' },
];

const CONTACT_EMAIL = 'vsishita215@gmail.com';

export function Hero({ onSelectPill }: HeroProps) {
  const { displayed, done } = useTypewriter(HERO_PROMPT, 36, 500);
  const [pillsVisible, setPillsVisible] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setPillsVisible(true);
    }, 400);
    return () => window.clearTimeout(timer);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = CONTACT_EMAIL;
      textarea.setAttribute('readonly', '');
      textarea.className = 'fixed -left-[9999px]';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section
      id="top"
      className="relative z-[1] h-screen w-full flex flex-col justify-end pb-12 md:justify-center md:pb-0 px-5 sm:px-8 md:px-12 overflow-hidden"
    >
      {/* Interactive Mouse Scrubber Background Video */}
      <BackgroundVideo />

      {/* Subtle vignette overlay */}
      <div className="absolute inset-0 z-[1] bg-black/25 pointer-events-none" />

      {/* Hero Content */}
      <div className="max-w-xl relative z-10">
        <p className="pointer-events-none select-none mb-5 sm:mb-6 text-[clamp(18px,4vw,26px)] leading-[1.3] font-normal text-white blur-[4px]">
          V Shree Ishitha
          <br />
          Software Developer · AI Trainer · Computer Science Engineer
        </p>

        <p className="text-white mb-5 sm:mb-6 text-[clamp(18px,4vw,26px)] leading-[1.35] font-normal min-h-[54px]">
          {displayed}
          {!done && (
            <span
              aria-hidden="true"
              className="inline-block w-[2px] h-[1.1em] bg-white align-middle ml-[2px] animate-blink"
            />
          )}
        </p>

        <div
          className={`flex flex-wrap gap-y-1 transition-[opacity,transform] duration-400 ease-out ${
            pillsVisible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-[8px]'
          }`}
        >
          {ACTION_PILLS.map((pill) => (
            <button
              key={pill.id}
              type="button"
              onClick={() => onSelectPill(pill.id)}
              className="inline-flex items-center justify-center bg-white text-black border border-black/10 rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.3em] mx-[0.2em] mb-[0.4em] whitespace-nowrap hover:bg-black hover:text-white transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
            >
              {pill.label}
            </button>
          ))}

          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label={`Copy email address ${CONTACT_EMAIL} to clipboard`}
            className="inline-flex items-center justify-center text-white bg-transparent border border-white rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.3em] mx-[0.2em] mb-[0.4em] whitespace-nowrap gap-2 sm:gap-3 hover:bg-white hover:text-black transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
          >
            <span>
              {copied ? (
                <>
                  Copied: {CONTACT_EMAIL}
                </>
              ) : (
                <>
                  Reach Ishitha:{' '}
                  <span className="underline underline-offset-1">
                    {CONTACT_EMAIL}
                  </span>
                </>
              )}
            </span>
            {copied ? (
              <Check className="w-3.5 h-3.5 text-emerald-300" />
            ) : (
              <svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="shrink-0"
              >
                <rect
                  x="4"
                  y="4"
                  width="6.5"
                  height="6.5"
                  rx="1"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
                <path
                  d="M8 2.5V2C8 1.44772 7.55228 1 7 1H2C1.44772 1 1 1.44772 1 2V7C1 7.55228 1.44772 8 2 8H2.5"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Slide-down Indicator at bottom */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-white/70 hover:text-white transition-colors cursor-pointer animate-bounce pointer-events-auto">
        <button
          type="button"
          onClick={() => onSelectPill('about')}
          className="flex flex-col items-center gap-1 text-xs font-mono tracking-wider cursor-pointer focus:outline-none"
        >
          <span>Slide down for resume details</span>
          <ChevronDown className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}
