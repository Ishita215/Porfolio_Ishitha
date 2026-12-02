import { useEffect, useRef, useState } from 'react';
import { BackgroundVideo } from './BackgroundVideo';
import './Hero.css';

const HERO_ROLES = [
  'Software Developer',
  'AI Trainer',
  'Computer Science Undergraduate',
];

export function Hero() {
  const [activeRole, setActiveRole] = useState(0);
  const [exitingRole, setExitingRole] = useState<number | null>(null);
  const roleIndex = useRef(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let exitTimeout = 0;
    const interval = window.setInterval(() => {
      const outgoingRole = roleIndex.current;
      const nextRole = (outgoingRole + 1) % HERO_ROLES.length;

      setExitingRole(outgoingRole);
      setActiveRole(nextRole);
      roleIndex.current = nextRole;
      window.clearTimeout(exitTimeout);
      exitTimeout = window.setTimeout(() => setExitingRole(null), 600);
    }, 2600);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(exitTimeout);
    };
  }, []);

  return (
    <section id="top" className="hero" aria-label="Introduction">
      <BackgroundVideo />

      <div className="hero__content">
        <div className="hero__text-group">
          <p className="hero__eyebrow">Hello, Myself</p>
          <h1 className="hero__name">V Shree Ishitha</h1>
          <div className="hero__divider" aria-hidden="true" />
          <div className="hero__roles">
            <span className="hero__role-rotator" aria-label={HERO_ROLES[activeRole]}>
              {HERO_ROLES.map((role, index) => (
                <span
                  key={role}
                  className={[
                    'hero__role',
                    index === activeRole ? 'is-active' : '',
                    index === exitingRole ? 'is-exit' : '',
                  ].filter(Boolean).join(' ')}
                  aria-hidden={index !== activeRole}
                >
                  {role}
                </span>
              ))}
            </span>
            <p className="hero__roles-sub">
              Software Developer · AI Trainer · Computer Science Undergraduate
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}