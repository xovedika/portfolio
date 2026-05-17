import type { ShowItem } from "../data";

type Props = {
  item: ShowItem | null;
  onClose: () => void;
};

export function DetailModal({ item, onClose }: Props) {
  if (!item) return null;

  return (
    <div className="modal-overlay" onClick={onClose} role="presentation">
      <div
        className="modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close">
          ×
        </button>
        <div className="modal-banner" style={{ background: item.gradient }}>
          <h2 id="modal-title">{item.title}</h2>
        </div>
        <div className="modal-body">
          <p className="modal-subtitle">{item.subtitle}</p>
          <div className="modal-meta">
            <span className="match">98% Match</span>
            <span>{item.year}</span>
            <span className="rating-badge">{item.rating}</span>
          </div>
          <p className="modal-desc">{item.description}</p>
          <div className="show-tags">
            {item.tags.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          {item.link && (
            <a className="btn-play modal-cta" href={item.link} target="_blank" rel="noreferrer">
              ▶ Open Link
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
