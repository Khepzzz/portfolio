import './SectionHeader.css';

export default function SectionHeader({ label, title, subtitle }) {
  return (
    <div className="section-header">
      <div className="section-badge">
        <span className="section-badge__dot" aria-hidden="true" />
        <span>{label}</span>
      </div>
      <h2 className="section-title text-gradient-tech">{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  );
}
