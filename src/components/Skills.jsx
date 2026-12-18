import { useMemo, useState } from 'react';
import { Activity, Cpu, Terminal, Wrench } from 'lucide-react';
import { hardSkills, skillCategories, softSkills, tools } from '../data/skills';
import { useReveal } from '../hooks/useReveal';
import { assetUrl } from '../utils/assetUrl';
import SectionHeader from './SectionHeader';
import SpotlightCard from './SpotlightCard';
import './Skills.css';

function polarToCartesian(cx, cy, radius, index, total) {
  const angle = -Math.PI / 2 + (index * 2 * Math.PI) / total;
  return {
    x: cx + radius * Math.cos(angle),
    y: cy + radius * Math.sin(angle),
  };
}

export default function Skills() {
  const [ref, visible] = useReveal();
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedSkillId, setSelectedSkillId] = useState(hardSkills[0].id);
  const [activeTraitId, setActiveTraitId] = useState(softSkills[0].id);
  const [activeToolId, setActiveToolId] = useState(tools[0].id);

  const filteredSkills = useMemo(() => {
    if (activeCategory === 'all') return hardSkills;
    return hardSkills.filter((s) => s.category === activeCategory);
  }, [activeCategory]);

  const activeSkill =
    filteredSkills.find((s) => s.id === selectedSkillId) || filteredSkills[0] || hardSkills[0];

  const activeTrait = softSkills.find((t) => t.id === activeTraitId) || softSkills[0];
  const activeTool = tools.find((t) => t.id === activeToolId) || tools[0];

  const handleCategoryChange = (catId) => {
    setActiveCategory(catId);
    const nextList = catId === 'all' ? hardSkills : hardSkills.filter((s) => s.category === catId);
    if (nextList.length > 0 && !nextList.some((s) => s.id === selectedSkillId)) {
      setSelectedSkillId(nextList[0].id);
    }
  };

  // Radar geometry (SVG 260x240)
  const cx = 130;
  const cy = 122;
  const maxR = 76;
  const ringSteps = [0.35, 0.68, 1];

  const radarVertices = softSkills.map((trait, idx) => {
    const r = (trait.score / 100) * maxR;
    return {
      ...trait,
      pt: polarToCartesian(cx, cy, r, idx, softSkills.length),
      outer: polarToCartesian(cx, cy, maxR, idx, softSkills.length),
      labelPt: polarToCartesian(cx, cy, maxR + 22, idx, softSkills.length),
    };
  });

  const dataPolygonPoints = radarVertices
    .map((v) => `${v.pt.x.toFixed(1)},${v.pt.y.toFixed(1)}`)
    .join(' ');

  return (
    <section
      id="skills"
      ref={ref}
      className={`section reveal-section ${visible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <SectionHeader
          label="Skills & Stack"
          title="Technical Capabilities"
          subtitle="Interactive capability console — click any module, protocol, or node to inspect my stack."
        />

        {/* ROW 1: Cyber Command Terminal + Hard Skills Matrix */}
        <SpotlightCard beam className="cyber-console">
          <div className="console-topbar">
            <div className="console-traffic" aria-hidden="true">
              <span className="traffic-dot traffic-dot--violet" />
              <span className="traffic-dot traffic-dot--cyan" />
              <span className="traffic-dot traffic-dot--dim" />
            </div>

            <div className="console-path">
              <Terminal size={13} />
              <span>david@portfolio:~/capabilities</span>
            </div>

            <div className="console-flags" role="tablist" aria-label="Skill category filter">
              {skillCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat.id}
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`console-flag ${
                    activeCategory === cat.id ? 'console-flag--active' : ''
                  }`}
                >
                  <span className="console-flag__cli">{cat.flag}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="console-body">
            {/* Left: Interactive Skill Nodes */}
            <div className="console-matrix">
              <div className="matrix-header">
                <span className="matrix-label">LOADED_MODULES ({filteredSkills.length})</span>
                <span className="matrix-hint">Click module to inspect</span>
              </div>

              <div className="matrix-grid">
                {filteredSkills.map((skill) => {
                  const isActive = activeSkill.id === skill.id;
                  return (
                    <button
                      key={skill.id}
                      type="button"
                      onClick={() => setSelectedSkillId(skill.id)}
                      className={`skill-node ${isActive ? 'skill-node--active' : ''}`}
                    >
                      <div className="skill-node__top">
                        <span className="skill-node__name">{skill.name}</span>
                        <span className="skill-node__tag">{skill.tag}</span>
                      </div>
                      <div className="skill-node__bar">
                        <span
                          className="skill-node__fill"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: Live Terminal Inspector */}
            <div className="console-inspector" aria-live="polite">
              <div className="inspector-scanlines" aria-hidden="true" />
              <div key={activeSkill.id} className="inspector-content">
                <div className="inspector-head">
                  <span className="inspector-prompt">
                    <span className="prompt-arrow">$</span> inspect --module{' '}
                    <strong>{activeSkill.id}</strong>
                  </span>
                  <span className="inspector-status">[{activeSkill.status}]</span>
                </div>

                <div className="inspector-cmd">
                  <code>&gt; {activeSkill.command}</code>
                </div>

                <div className="inspector-block">
                  <p className="inspector-key">// SUMMARY</p>
                  <p className="inspector-val">{activeSkill.summary}</p>
                </div>

                <div className="inspector-block">
                  <p className="inspector-key">// APPLIED_IN</p>
                  <p className="inspector-val inspector-val--cyan">{activeSkill.appliedIn}</p>
                </div>

                <div className="inspector-meter">
                  <div className="inspector-meter__row">
                    <span className="inspector-key">// PROFICIENCY_INDEX</span>
                    <span className="inspector-pct">{activeSkill.level}%</span>
                  </div>
                  <div className="meter-track">
                    <span
                      className="meter-fill"
                      style={{ width: `${activeSkill.level}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </SpotlightCard>

        {/* ROW 2: SVG Capability Radar + Circuit Tools Dock */}
        <div className="hud-lower-grid">
          {/* Left: Soft Skills Pentagon Radar */}
          <SpotlightCard className="hud-panel hud-radar-panel">
            <div className="hud-panel__head">
              <div className="hud-panel__title-wrap">
                <span className="hud-icon hud-icon--cyan">
                  <Activity size={18} />
                </span>
                <div>
                  <h3 className="hud-panel__title">System Protocols</h3>
                  <p className="hud-panel__sub">soft_skills.radar</p>
                </div>
              </div>
              <span className="hud-chip">5-AXIS HUD</span>
            </div>

            <div className="radar-layout">
              <div className="radar-svg-wrap">
                <svg
                  viewBox="0 0 260 240"
                  className="radar-svg"
                  role="img"
                  aria-label="Soft skills capability radar"
                >
                  {/* Concentric pentagon rings */}
                  {ringSteps.map((step) => {
                    const pts = softSkills
                      .map((_, i) => {
                        const p = polarToCartesian(cx, cy, maxR * step, i, softSkills.length);
                        return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
                      })
                      .join(' ');
                    return <polygon key={step} points={pts} className="radar-ring" />;
                  })}

                  {/* Axis lines */}
                  {radarVertices.map((v) => (
                    <line
                      key={v.id}
                      x1={cx}
                      y1={cy}
                      x2={v.outer.x}
                      y2={v.outer.y}
                      className="radar-axis"
                    />
                  ))}

                  {/* Capability polygon */}
                  <polygon points={dataPolygonPoints} className="radar-shape" />

                  {/* Interactive vertices + axis labels */}
                  {radarVertices.map((v) => {
                    const selected = v.id === activeTrait.id;
                    return (
                      <g
                        key={v.id}
                        className="radar-node-group"
                        onClick={() => setActiveTraitId(v.id)}
                      >
                        <circle
                          cx={v.pt.x}
                          cy={v.pt.y}
                          r={selected ? 6 : 4}
                          className={`radar-vertex ${selected ? 'radar-vertex--active' : ''}`}
                        />
                        <text
                          x={v.labelPt.x}
                          y={v.labelPt.y}
                          textAnchor="middle"
                          dominantBaseline="middle"
                          className={`radar-axis-label ${
                            selected ? 'radar-axis-label--active' : ''
                          }`}
                        >
                          {v.code}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div className="trait-controls">
                <div className="trait-list">
                  {softSkills.map((trait) => {
                    const selected = trait.id === activeTrait.id;
                    return (
                      <button
                        key={trait.id}
                        type="button"
                        onClick={() => setActiveTraitId(trait.id)}
                        className={`trait-btn ${selected ? 'trait-btn--active' : ''}`}
                      >
                        <span className="trait-btn__code">[{trait.code}]</span>
                        <span className="trait-btn__name">{trait.name}</span>
                        <span className="trait-btn__score">{trait.score}%</span>
                      </button>
                    );
                  })}
                </div>

                <div className="trait-readout">
                  <span className="trait-readout__tag">&gt; {activeTrait.code}_PROTOCOL:</span>
                  <p>{activeTrait.note}</p>
                </div>
              </div>
            </div>
          </SpotlightCard>

          {/* Right: Circuit Tools Dock */}
          <SpotlightCard className="hud-panel hud-tools-panel">
            <div className="hud-panel__head">
              <div className="hud-panel__title-wrap">
                <span className="hud-icon hud-icon--violet">
                  <Wrench size={18} />
                </span>
                <div>
                  <h3 className="hud-panel__title">Circuit Dock</h3>
                  <p className="hud-panel__sub">daily_tools.bus</p>
                </div>
              </div>
              <span className="hud-chip hud-chip--violet">
                <Cpu size={12} />
                <span>CORE_BUS</span>
              </span>
            </div>

            {/* Central Bus Hub */}
            <div className="circuit-hub">
              <div className="circuit-hub__core">
                <span className="circuit-hub__pulse" aria-hidden="true" />
                <span>WORKFLOW_CORE // {activeTool.node}</span>
              </div>
              <div className="circuit-bus-lines" aria-hidden="true">
                <span className="bus-line" />
                <span className="bus-signal" />
              </div>
            </div>

            {/* Tool Nodes */}
            <div className="circuit-tools-grid">
              {tools.map((tool) => {
                const selected = tool.id === activeTool.id;
                return (
                  <button
                    key={tool.id}
                    type="button"
                    onClick={() => setActiveToolId(tool.id)}
                    onMouseEnter={() => setActiveToolId(tool.id)}
                    className={`circuit-node ${selected ? 'circuit-node--active' : ''}`}
                  >
                    <div className="circuit-node__top">
                      <span className="circuit-node__id">{tool.node}</span>
                      <span className="circuit-node__led" aria-hidden="true" />
                    </div>
                    <div className="circuit-node__body">
                      <div className="circuit-node__icon">
                        <img src={assetUrl(tool.src)} alt={tool.name} loading="lazy" />
                      </div>
                      <div className="circuit-node__info">
                        <span className="circuit-node__name">{tool.name}</span>
                        <span className="circuit-node__role">{tool.role}</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="circuit-readout">
              <span className="circuit-readout__label">{activeTool.name}:</span>
              <span className="circuit-readout__desc">{activeTool.desc}</span>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
