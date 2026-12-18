import { ExternalLink, GitCommitHorizontal, GraduationCap } from 'lucide-react';
import { educationList } from '../data/education';
import { useReveal } from '../hooks/useReveal';
import { assetUrl } from '../utils/assetUrl';
import SectionHeader from './SectionHeader';
import SpotlightCard from './SpotlightCard';
import './Education.css';

export default function Education() {
  const [ref, visible] = useReveal();

  return (
    <section
      id="education"
      ref={ref}
      className={`section reveal-section ${visible ? 'is-visible' : ''}`}
    >
      <div className="container container--narrow">
        <SectionHeader
          label="Education"
          title="Academic Changelog"
          subtitle="Milestones and technical foundations that shaped my path in Information Systems."
        />

        <div className="edu-timeline">
          {educationList.map((edu, idx) => (
            <div key={edu.name} className="edu-item">
              <span
                aria-hidden="true"
                className={`edu-node ${idx === 0 ? 'edu-node--active' : ''}`}
              />
              <SpotlightCard className="edu-card">
                <div className="edu-changelog-bar">
                  <span className="edu-commit">
                    <GitCommitHorizontal size={14} />
                    <span>{edu.year}</span>
                  </span>
                  <span
                    className={`edu-status ${
                      idx === 0 ? 'edu-status--emerald' : 'edu-status--muted'
                    }`}
                  >
                    [{edu.status}]
                  </span>
                </div>

                <div className="edu-card__inner">
                  <div className="edu-logo-box">
                    {edu.logo ? (
                      <img src={assetUrl(edu.logo)} alt={`${edu.name} logo`} loading="lazy" />
                    ) : (
                      <GraduationCap size={30} />
                    )}
                  </div>

                  <div className="edu-body">
                    <h3 className="edu-school">
                      {edu.url ? (
                        <a href={edu.url} target="_blank" rel="noopener noreferrer">
                          <span>{edu.name}</span>
                          <ExternalLink size={14} />
                        </a>
                      ) : (
                        edu.name
                      )}
                    </h3>
                    <p className="edu-degree">{edu.degree}</p>
                    <p className="edu-desc">{edu.desc}</p>

                    {edu.tags && (
                      <div className="edu-tags">
                        {edu.tags.map((tag) => (
                          <span key={tag} className="edu-tag">
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </SpotlightCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
