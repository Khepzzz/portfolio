import { useEffect, useState } from 'react';
import { Calendar, Check, Clock, Copy, FileCode2, FileText, MapPin, Sliders } from 'lucide-react';
import { calculateAge, profile } from '../data/profile';
import { useReveal } from '../hooks/useReveal';
import SectionHeader from './SectionHeader';
import SpotlightCard from './SpotlightCard';
import './About.css';

function formatJeparaTime() {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return 'UTC+7';
  }
}

export default function About() {
  const [ref, visible] = useReveal();
  const [activeTab, setActiveTab] = useState('identity');
  const [copiedCode, setCopiedCode] = useState(false);
  const [localTime, setLocalTime] = useState(() => formatJeparaTime());
  const age = calculateAge(profile.birthDate);

  useEffect(() => {
    const id = setInterval(() => {
      setLocalTime(formatJeparaTime());
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const jsonLines = [
    { num: '01', text: '{', type: 'brace' },
    { num: '02', key: 'name', val: `"${profile.fullName}"`, type: 'string' },
    { num: '03', key: 'born', val: `"${profile.birthDisplay}"`, type: 'string' },
    { num: '04', key: 'age', val: `${age}`, type: 'number' },
    { num: '05', key: 'location', val: `"${profile.location}"`, type: 'string' },
    { num: '06', key: 'degree', val: `"B.S. Information Systems"`, type: 'string' },
    { num: '07', key: 'mode', val: `"Remote & On-Site"`, type: 'string' },
    { num: '08', key: 'status', val: `"Available"`, type: 'emerald', last: true },
    { num: '09', text: '}', type: 'brace' },
  ];

  const configLines = [
    { num: '01', raw: 'export default defineDeveloper({', tone: 'kw' },
    { num: '02', raw: '  primary: ["Laravel", "JavaScript", "Node.js"],', tone: 'str' },
    { num: '03', raw: '  aiStack: ["Python", "Gemini/Groq", "ChromaDB"],', tone: 'cyan' },
    { num: '04', raw: '  pipelines: ["FFmpeg", "Real-ESRGAN", "Roblox"],', tone: 'str' },
    { num: '05', raw: '  fieldOps: ["PWA", "Apps Script", "Leaflet GIS"],', tone: 'cyan' },
    { num: '06', raw: '  focus: "Clean UX + Real-World Automation",', tone: 'em' },
    { num: '07', raw: '  cleanArchitecture: true,', tone: 'num' },
    { num: '08', raw: '});', tone: 'kw' },
  ];

  const handleCopyCode = async () => {
    const payload =
      activeTab === 'identity'
        ? JSON.stringify(
            {
              name: profile.fullName,
              born: profile.birthDisplay,
              age,
              location: profile.location,
              degree: 'B.S. Information Systems',
              mode: 'Remote & On-Site',
              status: 'Available',
            },
            null,
            2
          )
        : configLines.map((l) => l.raw).join('\n');

    try {
      await navigator.clipboard.writeText(payload);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1800);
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
          {/* Interactive Multi-Tab IDE Card */}
          <SpotlightCard beam className="about-ide-card">
            <div className="ide-topbar">
              <div className="ide-tabs" role="tablist" aria-label="Developer files">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'identity'}
                  onClick={() => setActiveTab('identity')}
                  className={`ide-tab ${activeTab === 'identity' ? 'ide-tab--active' : ''}`}
                >
                  <FileCode2 size={14} />
                  <span>identity.json</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'config'}
                  onClick={() => setActiveTab('config')}
                  className={`ide-tab ${activeTab === 'config' ? 'ide-tab--active' : ''}`}
                >
                  <Sliders size={13} />
                  <span>focus.config.js</span>
                </button>
              </div>

              <button type="button" onClick={handleCopyCode} className="ide-copy-btn">
                {copiedCode ? (
                  <>
                    <Check size={12} />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={12} />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="ide-code" role="region" aria-label="Developer inspector">
              {activeTab === 'identity'
                ? jsonLines.map((line) => (
                    <div key={line.num} className="ide-line">
                      <span className="ide-ln">{line.num}</span>
                      {line.type === 'brace' ? (
                        <span className="tok-brace">{line.text}</span>
                      ) : (
                        <span className="ide-kv">
                          <span className="tok-key">&quot;{line.key}&quot;</span>
                          <span className="tok-punct">: </span>
                          <span className={`tok-${line.type}`}>{line.val}</span>
                          {!line.last && <span className="tok-punct">,</span>}
                        </span>
                      )}
                    </div>
                  ))
                : configLines.map((line) => (
                    <div key={line.num} className="ide-line">
                      <span className="ide-ln">{line.num}</span>
                      <span className={`ide-raw ide-raw--${line.tone}`}>{line.raw}</span>
                    </div>
                  ))}
            </div>

            <div className="ide-statusbar">
              <div className="ide-statusbar__left">
                <span className="ide-ready-dot" aria-hidden="true" />
                <span>{activeTab === 'identity' ? 'JSON • UTF-8' : 'ESM • UTF-8'}</span>
              </div>
              <div className="ide-statusbar__right">
                <Clock size={12} />
                <span>JEPARA {localTime} WIB</span>
              </div>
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
