import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Cpu,
  Eye,
  FolderGit2,
  Github,
  Lock,
  Terminal,
} from 'lucide-react';
import { projectFilters, projects } from '../data/projects';
import { useReveal } from '../hooks/useReveal';
import { assetUrl } from '../utils/assetUrl';
import SectionHeader from './SectionHeader';
import SpotlightCard from './SpotlightCard';
import './Projects.css';

export default function Projects({ onSelectProject }) {
  const [ref, visible] = useReveal();
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return projects;
    return projects.filter((p) => p.group === activeFilter);
  }, [activeFilter]);

  const countFor = (id) =>
    id === 'all' ? projects.length : projects.filter((p) => p.group === id).length;

  const featuredCount =
    filteredProjects.length >= 6 ? 2 : filteredProjects.length % 2 === 1 ? 1 : 0;

  return (
    <section
      id="projects"
      ref={ref}
      className={`section reveal-section ${visible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <SectionHeader
          label="Projects"
          title="Featured Systems & Apps"
          subtitle="Real-world web apps, field operations PWAs, media pipelines, and AI automation systems."
        />

        {/* Interactive Category Filter */}
        <div className="project-filters" role="tablist" aria-label="Filter projects">
          {projectFilters.map((filter) => {
            const active = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(filter.id)}
                className={`filter-pill ${active ? 'filter-pill--active' : ''}`}
              >
                <span>{filter.label}</span>
                <span className="filter-pill__count">{countFor(filter.id)}</span>
              </button>
            );
          })}
        </div>

        <div className="projects-bento">
          {filteredProjects.map((project, idx) => {
            const isArch = project.mode === 'architecture';
            const isFeatured = idx < featuredCount;

            return (
              <SpotlightCard
                key={project.id}
                beam={isFeatured}
                className={`project-card ${
                  isFeatured ? 'project-card--featured' : 'project-card--compact'
                }`}
              >
                <div className={isFeatured ? 'project-grid' : 'project-stack'}>
                  {/* Visual: Clean App Window Chrome OR Architecture Blueprint */}
                  {isArch ? (
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="project-arch-btn tilt-surface"
                    >
                      <div className="arch-top">
                        <span className="preview-live">
                          <span className="preview-live__dot" aria-hidden="true" />
                          <span>ARCHITECTURE_BLUEPRINT</span>
                        </span>
                        <span className="arch-bot-badge">
                          <Bot size={13} />
                          <span>discord.py</span>
                        </span>
                      </div>

                      <div className="arch-pipeline">
                        {project.architecture?.pipeline.map((stage) => (
                          <div key={stage.step} className="arch-stage">
                            <span className="arch-stage__step">{stage.step}</span>
                            <div className="arch-stage__text">
                              <strong>{stage.node}</strong>
                              <span>{stage.detail}</span>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="arch-foot">
                        <span className="preview-chip">
                          <Terminal size={13} />
                          <span>{project.modules.length} Code Modules</span>
                        </span>
                        <span className="preview-chip preview-chip--muted">
                          <span>Inspect</span>
                          <ArrowUpRight size={13} />
                        </span>
                      </div>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="project-window tilt-surface"
                    >
                      {/* Clean Window Top Chrome — keeps screenshot 100% unobstructed */}
                      <div className="project-window__bar">
                        <div className="project-window__dots" aria-hidden="true">
                          <span className="win-dot win-dot--violet" />
                          <span className="win-dot win-dot--cyan" />
                          <span className="win-dot win-dot--dim" />
                        </div>

                        <span className="project-window__domain">
                          {project.domain || 'app.local'}
                        </span>

                        <span className="project-window__views">
                          <Eye size={12} />
                          <span>{project.modules.length} Views</span>
                        </span>
                      </div>

                      <div className="project-window__screen">
                        <img
                          src={assetUrl(project.previewImg || project.img)}
                          alt={project.title}
                          loading="lazy"
                          className="project-preview-img"
                        />
                        <span className="project-scanline" aria-hidden="true" />
                        <span className="hud-bracket hud-bracket--tl" aria-hidden="true" />
                        <span className="hud-bracket hud-bracket--tr" aria-hidden="true" />
                        <span className="hud-bracket hud-bracket--bl" aria-hidden="true" />
                        <span className="hud-bracket hud-bracket--br" aria-hidden="true" />

                        <div className="project-hover-cta">
                          <span>Open System Inspector</span>
                          <ArrowUpRight size={14} />
                        </div>
                      </div>
                    </button>
                  )}

                  {/* Info */}
                  <div className="project-info">
                    <div className="project-header">
                      <div className="project-brand">
                        {project.img ? (
                          <img
                            src={assetUrl(project.img)}
                            alt={`${project.title} icon`}
                            loading="lazy"
                            className="project-thumb"
                          />
                        ) : (
                          <div className="project-thumb-fallback" aria-hidden="true">
                            {isArch ? <Bot size={22} /> : <Cpu size={22} />}
                          </div>
                        )}
                        <div>
                          <span className="project-category">{project.category}</span>
                          <h3 className="project-title">{project.title}</h3>
                        </div>
                      </div>

                      <span className="project-year">{project.year}</span>
                    </div>

                    <p className="project-desc">{project.desc}</p>

                    {project.keyFeatures && (
                      <div className="project-features">
                        <p className="project-features__label">// KEY_CAPABILITIES</p>
                        <ul className="project-features__grid">
                          {project.keyFeatures.map((feat) => (
                            <li key={feat}>
                              <CheckCircle2 size={14} />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="project-tags">
                      {project.tech.map((t) => (
                        <span key={t} className="project-tag">
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="project-actions">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="btn-cyber"
                      >
                        <FolderGit2 size={16} />
                        <span>{isArch ? 'Inspect Architecture' : 'Inspect System'}</span>
                      </button>

                      {project.github ? (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-ghost-tech"
                        >
                          <Github size={16} />
                          <span>View on GitHub</span>
                        </a>
                      ) : (
                        <span className="project-access-badge">
                          <Lock size={14} />
                          <span>{project.accessLabel || 'Private Project'}</span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
