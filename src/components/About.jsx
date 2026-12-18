import { useState } from 'react';
import { Calendar, Check, Copy, FileCode2, FileText, MapPin } from 'lucide-react';
import { calculateAge, profile } from '../data/profile';
import { useReveal } from '../hooks/useReveal';
import SectionHeader from './SectionHeader';
import SpotlightCard from './SpotlightCard';
import './About.css';

export default function About() {
  const [ref, visible] = useReveal();
  const [copiedJson, setCopiedJson] = useState(false);
  const age = calculateAge(profile.birthDate);

  const jsonLines = [
    { num: '01', text: '{', type: 'brace' },
    { num: '02', key: 'name', val: `"${profile.fullName}"`, type: 'string' },
    { num: '03', key: 'born', val: `"${profile.birthDisplay}"`, type: 'string' },
    { num: '04', key: 'age', val: `${age}`, type: 'number' },
    { num: '05', key: 'location', val: `"${profile.location}"`, type: 'string' },
    { num: '06', key: 'status', val: `"Available"`, type: 'emerald' },
    { num: '07', text: '}', type: 'brace' },
  ];

  const handleCopyJson = async () => {
    const payload = JSON.stringify(
      {
        name: profile.fullName,
        born: profile.birthDisplay,
        age,
        location: profile.location,
        status: 'Available',
      },
      null,
      2
    );
    try {
      await navigator.clipboard.writeText(payload);
      setCopiedJson(true);
      setTimeout(() => setCopiedJson(false), 1800);
    } catch {
      // Ignore if clipboard unavailable
    }
  };

  return (
    <section
      id="about"
      ref={ref}
      className={`section reveal-section ${visible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <SectionHeader
          label="About Me"
          title="Background & Profile"
          subtitle="A quick overview of who I am, where I'm based, and how I approach web engineering."
        />

        <div className="about-bento">
          {/* IDE JSON Config Card */}
          <SpotlightCard className="about-ide-card">
            <div className="ide-topbar">
              <div className="ide-file">
                <FileCode2 size={15} />
                <span>identity.json</span>
              </div>
              <button
                type="button"
                onClick={handleCopyJson}
                className="ide-copy-btn"
              >
                {copiedJson ? (
                  <>
                    <Check size={12} />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={12} />
                    <span>Copy JSON</span>
                  </>
                )}
              </button>
            </div>

            <div className="ide-code" role="region" aria-label="Identity JSON">
              {jsonLines.map((line) => (
                <div key={line.num} className="ide-line">
                  <span className="ide-ln">{line.num}</span>
                  {line.type === 'brace' ? (
                    <span className="tok-brace">{line.text}</span>
                  ) : (
                    <span className="ide-kv">
                      <span className="tok-key">&quot;{line.key}&quot;</span>
                      <span className="tok-punct">: </span>
                      <span className={`tok-${line.type}`}>{line.val}</span>
                      {line.num !== '06' && <span className="tok-punct">,</span>}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </SpotlightCard>

          {/* Developer Profile + Focus Telemetry */}
          <SpotlightCard className="about-bio-card">
            <div>
              <div className="card-head">
                <div className="card-head__icon card-head__icon--cyan">
                  <FileText size={20} />
                </div>
                <div>
                  <h3 className="card-head__title">Developer Profile</h3>
                  <p className="card-head__meta">README.md // engineering_mindset</p>
                </div>
              </div>
              <p className="about-bio-text">{profile.bio}</p>
            </div>

            <div className="about-highlights">
              {profile.highlights.map((item) => (
                <div key={item.label} className="highlight-box">
                  <p className="highlight-box__label">{item.label}</p>
                  <p className="highlight-box__value">{item.value}</p>
                </div>
              ))}
            </div>
          </SpotlightCard>

          {/* Telemetry Status Strip */}
          <SpotlightCard className="about-status-strip">
            <div className="strip-item">
              <MapPin size={16} />
              <span>Based in {profile.location} — open to remote &amp; on-site collaboration</span>
            </div>
            <div className="strip-item strip-item--mono">
              <Calendar size={15} />
              <span>Information Systems Graduate (2025)</span>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
