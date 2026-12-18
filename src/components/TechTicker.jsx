import './TechTicker.css';

const TICKER_ITEMS = [
  'Laravel & Livewire',
  'JavaScript / Node.js',
  'Python Async & AI',
  'FFmpeg & Real-ESRGAN',
  'Roblox Open Cloud',
  'Multi-LLM & ChromaDB',
  'Google Apps Script',
  'Leaflet Satellite GIS',
  'Discord.py Automation',
  'REST API & WebSocket',
  'MySQL & SQLite',
  'PWA Architecture',
];

export default function TechTicker() {
  return (
    <div className="tech-ticker" aria-label="Core technologies">
      <div className="tech-ticker__track">
        {[0, 1].map((dup) => (
          <div key={dup} className="tech-ticker__group" aria-hidden={dup === 1}>
            {TICKER_ITEMS.map((item) => (
              <span key={`${dup}-${item}`} className="tech-ticker__item">
                <span className="tech-ticker__dot" />
                <span>{item}</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
