import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  FolderTree,
  Globe,
  Maximize2,
  Minimize2,
  Terminal,
  X,
} from 'lucide-react';
import { assetUrl } from '../utils/assetUrl';
import './ProjectModal.css';

export default function ProjectModal({ project, onClose }) {
  const [moduleIndex, setModuleIndex] = useState(0);
  const [slideIndex, setSlideIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  const isArch = project?.mode === 'architecture';
  const modules = project?.modules ?? [];
  const activeModule = modules[moduleIndex];
  const images = activeModule?.images ?? [];

  useEffect(() => {
    setModuleIndex(0);
    setSlideIndex(0);
    setZoomed(false);
  }, [project]);

  useEffect(() => {
    if (!project) return undefined;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (zoomed) {
          setZoomed(false);
        } else {
          onClose();
        }
      } else if (!isArch && e.key === 'ArrowRight' && images.length > 1) {
        setSlideIndex((prev) => (prev + 1) % images.length);
      } else if (!isArch && e.key === 'ArrowLeft' && images.length > 1) {
        setSlideIndex((prev) => (prev - 1 + images.length) % images.length);
      } else if (e.key === 'ArrowDown' && modules.length > 1) {
        e.preventDefault();
        setModuleIndex((prev) => (prev + 1) % modules.length);
        setSlideIndex(0);
      } else if (e.key === 'ArrowUp' && modules.length > 1) {
        e.preventDefault();
        setModuleIndex((prev) => (prev - 1 + modules.length) % modules.length);
        setSlideIndex(0);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, isArch, images.length, modules.length, zoomed, onClose]);

  if (!project || !activeModule) return null;

  const selectModule = (idx) => {
    setModuleIndex(idx);
    setSlideIndex(0);
  };

  const nextSlide = () => setSlideIndex((prev) => (prev + 1) % images.length);
  const prevSlide = () => setSlideIndex((prev) => (prev - 1 + images.length) % images.length);
  const currentImg = images[slideIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      onClick={onClose}
      className="modal-overlay"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`modal-dialog ${zoomed ? 'modal-dialog--zoomed' : ''}`}
      >
        {/* Top Inspector Bar */}
        <div className="modal-head">
          <div className="modal-head__left">
            <div className="modal-traffic" aria-hidden="true">
              <span className="modal-dot-ui modal-dot-ui--violet" />
              <span className="modal-dot-ui modal-dot-ui--cyan" />
              <span className="modal-dot-ui modal-dot-ui--dim" />
            </div>
            <div className="modal-head__text">
              <p className="modal-head__meta">
                {isArch ? 'ARCHITECTURE_INSPECTOR' : 'SYSTEM_INSPECTOR'} // {project.category} •{' '}
                {project.year}
              </p>
              <h3 className="modal-head__title">{project.title}</h3>
            </div>
          </div>

          <button
            type="button"
            aria-label="Close modal"
            onClick={onClose}
            className="modal-close"
          >
            <X size={19} />
          </button>
        </div>

        {/* Split Command Layout */}
        <div className={`modal-split ${zoomed ? 'modal-split--zoomed' : ''}`}>
          {/* Left Stage: Architecture Explorer OR Browser Screenshot Viewport */}
          {isArch ? (
            <div className="modal-stage">
              <div className="arch-inspector-box">
                <div className="viewport-chrome">
                  <div className="viewport-url">
                    <Cpu size={13} />
                    <span>
                      system://{project.domain}/<strong>{activeModule.route}</strong>
                    </span>
                  </div>
                  <span className="viewport-tag">[{activeModule.tag}]</span>
                </div>

                {/* System Pipeline Diagram */}
                <div className="modal-arch-pipeline">
                  <p className="modal-arch-label">// RUNTIME_PIPELINE_FLOW</p>
                  <div className="modal-arch-grid">
                    {project.architecture?.pipeline.map((stage) => (
                      <div key={stage.step} className="modal-arch-node">
                        <span className="modal-arch-step">{stage.step}</span>
                        <strong>{stage.node}</strong>
                        <p>{stage.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Module Code Structure Terminal */}
                <div className="modal-code-box">
                  <div className="modal-code-head">
                    <Terminal size={13} />
                    <span>MODULE_BLUEPRINT :: {activeModule.route}</span>
                  </div>
                  <pre className="modal-code-pre">
                    {(activeModule.codeSnippet || []).join('\n')}
                  </pre>
                </div>
              </div>
            </div>
          ) : (
            <div className="modal-stage">
              <div className="viewport-frame">
                <div className="viewport-chrome">
                  <div className="viewport-url">
                    <Globe size={13} />
                    <span>
                      https://{project.domain || 'app.local'}
                      <strong>{activeModule.route || '/'}</strong>
                    </span>
                  </div>

                  <div className="viewport-chrome__actions">
                    <span className="viewport-tag">[{activeModule.tag || 'VIEW'}]</span>
                    <button
                      type="button"
                      aria-label={zoomed ? 'Exit expanded view' : 'Expand view'}
                      onClick={() => setZoomed((z) => !z)}
                      className="viewport-zoom-btn"
                    >
                      {zoomed ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
                      <span>{zoomed ? 'Compact' : 'Expand'}</span>
                    </button>
                  </div>
                </div>

                <div className="modal-viewer">
                  <img
                    key={currentImg}
                    src={assetUrl(currentImg)}
                    alt={`${activeModule.halaman} preview ${slideIndex + 1}`}
                    decoding="async"
                    className="modal-viewer__img"
                  />

                  {images.length > 1 && (
                    <>
                      <button
                        type="button"
                        aria-label="Previous slide"
                        onClick={prevSlide}
                        className="modal-nav-btn modal-nav-btn--prev"
                      >
                        <ChevronLeft size={20} />
                      </button>
                      <button
                        type="button"
                        aria-label="Next slide"
                        onClick={nextSlide}
                        className="modal-nav-btn modal-nav-btn--next"
                      >
                        <ChevronRight size={20} />
                      </button>
                    </>
                  )}

                  <div className="modal-counter">
                    VIEW {slideIndex + 1} / {images.length}
                  </div>
                </div>
              </div>

              {images.length > 1 && (
                <div className="filmstrip" role="list" aria-label="Screenshot thumbnails">
                  {images.map((img, idx) => (
                    <button
                      key={img}
                      type="button"
                      onClick={() => setSlideIndex(idx)}
                      aria-label={`Select screenshot ${idx + 1}`}
                      className={`filmstrip-item ${
                        idx === slideIndex ? 'filmstrip-item--active' : ''
                      }`}
                    >
                      <img src={assetUrl(img)} alt="" loading="lazy" decoding="async" />
                      <span className="filmstrip-idx">0{idx + 1}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Right Sidebar: Route / Module Explorer + Specs */}
          {!zoomed && (
            <aside className="modal-sidebar">
              <div className="sidebar-section">
                <div className="sidebar-label">
                  <FolderTree size={14} />
                  <span>
                    {isArch ? `CODE_MODULES (${modules.length})` : `APP_ROUTES (${modules.length})`}
                  </span>
                </div>

                <div className="route-list">
                  {modules.map((mod, idx) => {
                    const active = idx === moduleIndex;
                    return (
                      <button
                        key={mod.id || mod.halaman}
                        type="button"
                        onClick={() => selectModule(idx)}
                        className={`route-item ${active ? 'route-item--active' : ''}`}
                      >
                        <div className="route-item__main">
                          <span className="route-item__path">{mod.route}</span>
                          <span className="route-item__name">{mod.halaman}</span>
                        </div>
                        <span className="route-item__count">
                          {isArch ? mod.tag : `${mod.images.length} img`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="sidebar-section sidebar-specs">
                <div className="specs-top">
                  <span className="specs-badge">[{activeModule.tag}]</span>
                  <span className="specs-tech">{activeModule.tech}</span>
                </div>

                <h4 className="specs-title">{activeModule.halaman}</h4>
                <p className="specs-desc">{activeModule.desc}</p>

                {activeModule.highlights && (
                  <ul className="specs-highlights">
                    {activeModule.highlights.map((item) => (
                      <li key={item}>
                        <CheckCircle2 size={14} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </aside>
          )}
        </div>

        {/* Bottom HUD Bar */}
        <div className="modal-foot">
          <div className="modal-shortcuts">
            {!isArch && (
              <span>
                <kbd>←</kbd> <kbd>→</kbd> Slide
              </span>
            )}
            <span>
              <kbd>↑</kbd> <kbd>↓</kbd> {isArch ? 'Module' : 'Route'}
            </span>
            <span>
              <kbd>ESC</kbd> {zoomed ? 'Exit Expand' : 'Close'}
            </span>
          </div>

          <div className="modal-pager">
            <button
              type="button"
              disabled={moduleIndex === 0}
              onClick={() => selectModule(moduleIndex - 1)}
              className="modal-pager-btn"
            >
              Previous Module
            </button>
            <button
              type="button"
              disabled={moduleIndex === modules.length - 1}
              onClick={() => selectModule(moduleIndex + 1)}
              className="modal-pager-btn"
            >
              Next Module
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
