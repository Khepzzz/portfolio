import { useEffect, useState } from 'react';
import { ArrowDownRight, Code2, Sparkles } from 'lucide-react';
import { profile } from '../data/profile';
import { assetUrl } from '../utils/assetUrl';
import ParticleField from './ParticleField';
import './Hero.css';

export default function Hero({ modalOpen = false }) {
  const roles = profile.typedRoles;
  const [roleIdx, setRoleIdx] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setCharCount(roles[0].length);
      return undefined;
    }

    const current = roles[roleIdx];
    let delay = deleting ? 38 : 68;

    if (!deleting && charCount === current.length) {
      delay = 1800;
    } else if (deleting && charCount === 0) {
      delay = 280;
    }

    const timer = setTimeout(() => {
      if (!deleting && charCount < current.length) {
        setCharCount((c) => c + 1);
      } else if (!deleting && charCount === current.length) {
        setDeleting(true);
      } else if (deleting && charCount > 0) {
        setCharCount((c) => c - 1);
      } else {
        setDeleting(false);
        setRoleIdx((i) => (i + 1) % roles.length);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [charCount, deleting, roleIdx, roles]);

  const displayedRole = roles[roleIdx].slice(0, charCount);

  return (
    <section className="hero">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />
      <ParticleField paused={modalOpen} />

      <div className="container hero-container">
        <div className="hero-layout">
          <div className="hero-intro">
            <div className="hero-status">
              <span className="status-pulse" aria-hidden="true">
                <span className="status-pulse__ring" />
                <span className="status-pulse__dot" />
              </span>
              <span>{profile.status}</span>
            </div>

            <div>
              <p className="hero-prompt">&gt; Hello, I&apos;m</p>
              <h1 className="hero-title text-gradient-tech">{profile.fullName}</h1>
            </div>

            <div className="hero-role-bar" aria-live="polite">
              <span className="hero-role-prefix">$</span>
              <span>{displayedRole}</span>
              <span className="hero-cursor" aria-hidden="true" />
            </div>

            <p className="hero-desc">
              Building practical web applications, field operations tools, and automation pipelines with{' '}
              <strong>Laravel</strong>, <strong>JavaScript / Node.js</strong>, and{' '}
              <strong>Python AI</strong> systems.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="btn-cyber">
                <Sparkles size={16} />
                <span>Explore Projects</span>
              </a>
              <a href="#contact" className="btn-ghost-tech">
                <span>Get In Touch</span>
                <ArrowDownRight size={16} />
              </a>
            </div>

            <div className="hero-telemetry">
              <div className="telemetry-cell">
                <span className="telemetry-val">6+</span>
                <span className="telemetry-lbl">Systems Built</span>
              </div>
              <div className="telemetry-cell">
                <span className="telemetry-val">4</span>
                <span className="telemetry-lbl">Core Stacks</span>
              </div>
              <div className="telemetry-cell">
                <span className="telemetry-val">PWA • AI</span>
                <span className="telemetry-lbl">Media &amp; Bots</span>
              </div>
              <div className="telemetry-cell">
                <span className="telemetry-val">Jepara</span>
                <span className="telemetry-lbl">UTC+7 Remote</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="avatar-hud">
              <span className="avatar-corner avatar-corner--tl" aria-hidden="true" />
              <span className="avatar-corner avatar-corner--tr" aria-hidden="true" />
              <span className="avatar-corner avatar-corner--bl" aria-hidden="true" />
              <span className="avatar-corner avatar-corner--br" aria-hidden="true" />
              <div className="avatar-orbit avatar-orbit--outer" aria-hidden="true">
                <span className="orbit-beacon" />
              </div>
              <div className="avatar-orbit avatar-orbit--inner" aria-hidden="true" />
              <div className="avatar-halo" aria-hidden="true" />

              <div className="avatar-frame">
                <div className="avatar-inner">
                  <img
                    src={assetUrl(profile.avatar)}
                    alt={profile.fullName}
                    width={800}
                    height={800}
                    fetchPriority="high"
                    className="avatar-img"
                  />
                </div>
              </div>

              <div className="avatar-tech-tag">
                <Code2 size={14} />
                <span>{profile.heroTechTag}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
