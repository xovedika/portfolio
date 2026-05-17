import type { ShowItem } from "../data";

type Props = {
  item: ShowItem;
  onOpen: (item: ShowItem) => void;
  large?: boolean;
};

export function ShowCard({ item, onOpen, large }: Props) {
  const inner = (
    <>
      <div className="show-card-inner">
        <span className="show-subtitle">{item.subtitle}</span>
        <h3 className="show-title">{item.title}</h3>
      </div>
      <div className="show-hover">
        <div className="show-hover-top">
          <button
            type="button"
            className="mini-play"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              if (item.link) window.open(item.link, "_blank");
              else onOpen(item);
            }}
          >
            ▶
          </button>
          <span className="show-rating">{item.rating}</span>
        </div>
        <p className="show-hover-desc">{item.description}</p>
        <div className="show-tags">
          {item.tags.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </div>
    </>
  );

  return (
    <div className={`show-card-wrap ${large ? "large" : ""}`}>
      {item.link ? (
        <a
          className="show-card"
          style={{ background: item.gradient }}
          href={item.link}
          target="_blank"
          rel="noreferrer"
        >
          {inner}
        </a>
      ) : (
        <button
          type="button"
          className="show-card"
          style={{ background: item.gradient }}
          onClick={() => onOpen(item)}
        >
          {inner}
        </button>
      )}
    </div>
  );
}
