import { useEffect, useRef, useState } from 'react';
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
  const hudRef = useRef(null);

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

  const handleHeroPointerMove = (e) => {
    const el = hudRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    const clampedX = Math.max(-1, Math.min(1, nx));
    const clampedY = Math.max(-1, Math.min(1, ny));
    el.style.setProperty('--px', clampedX.toFixed(3));
    el.style.setProperty('--py', clampedY.toFixed(3));
  };

  const resetHeroPointer = () => {
    const el = hudRef.current;
    if (!el) return;
    el.style.setProperty('--px', '0');
    el.style.setProperty('--py', '0');
  };

  const displayedRole = roles[roleIdx].slice(0, charCount);

  return (
    <section
      className="hero"
      onMouseMove={handleHeroPointerMove}
      onMouseLeave={resetHeroPointer}
    >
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
            <div ref={hudRef} className="avatar-hud">
              <span className="avatar-corner avatar-corner--tl" aria-hidden="true" />
              <span className="avatar-corner avatar-corner--tr" aria-hidden="true" />
              <span className="avatar-corner avatar-corner--bl" aria-hidden="true" />
              <span className="avatar-corner avatar-corner--br" aria-hidden="true" />
              <div className="avatar-orbit avatar-orbit--outer" aria-hidden="true">
                <span className="orbit-beacon" />
              </div>
              <div className="avatar-orbit avatar-orbit--inner" aria-hidden="true" />
              <div className="avatar-halo" aria-hidden="true" />

              {/* Circular Reactor Backdrop Frame */}
              <div className="avatar-stage">
                <div className="avatar-frame">
                  <div className="avatar-inner">
                    <div className="avatar-bg-aura" aria-hidden="true" />
                    <div className="avatar-bg-grid" aria-hidden="true" />

                    <svg
                      viewBox="0 0 300 300"
                      className="avatar-hud-svg"
                      aria-hidden="true"
                    >
                      <g className="hud-circuits">
                        <path d="M 10 92 L 58 92 L 88 122" />
                        <path d="M 18 205 L 68 205 L 96 178" />
                        <path d="M 290 88 L 242 88 L 214 116" />
                        <path d="M 284 202 L 236 202 L 208 174" />
                        <circle cx="88" cy="122" r="2.6" className="hud-node hud-node--violet" />
                        <circle cx="96" cy="178" r="2.6" className="hud-node hud-node--violet" />
                        <circle cx="214" cy="116" r="2.6" className="hud-node hud-node--cyan" />
                        <circle cx="208" cy="174" r="2.6" className="hud-node hud-node--cyan" />
                      </g>

                      <g className="hud-ring-cw">
                        <circle
                          cx="150"
                          cy="134"
                          r="106"
                          fill="none"
                          stroke="rgba(139, 92, 246, 0.36)"
                          strokeWidth="1.5"
                          strokeDasharray="4 6"
                        />
                        <circle
                          cx="150"
                          cy="134"
                          r="95"
                          fill="none"
                          stroke="rgba(34, 211, 238, 0.62)"
                          strokeWidth="3"
                          strokeDasharray="50 26 14 40"
                          strokeLinecap="round"
                        />
                      </g>

                      <g className="hud-ring-ccw">
                        <circle
                          cx="150"
                          cy="134"
                          r="76"
                          fill="none"
                          stroke="rgba(196, 181, 253, 0.6)"
                          strokeWidth="2.5"
                          strokeDasharray="36 24 12 34"
                          strokeLinecap="round"
                        />
                        <circle
                          cx="150"
                          cy="134"
                          r="63"
                          fill="none"
                          stroke="rgba(34, 211, 238, 0.34)"
                          strokeWidth="1"
                          strokeDasharray="2 5"
                        />
                      </g>
                    </svg>

                    <div className="avatar-floor" aria-hidden="true">
                      <span className="floor-ring floor-ring--1" />
                      <span className="floor-ring floor-ring--2" />
                    </div>
                  </div>
                </div>

                {/* 3D Pop-Out Cutout Layer: bottom clipped to exact circle arc, head rises above top rim */}
                <div className="avatar-popout">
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
