import './SectionDivider.css';

export default function SectionDivider({ label }) {
  return (
    <div className="cyber-divider" aria-hidden="true">
      <span className="cyber-divider__line" />
      <span className="cyber-divider__tag">
        <span className="cyber-divider__node" />
        <span>{label}</span>
      </span>
      <span className="cyber-divider__line" />
    </div>
  );
}
