import { useRef } from "react";
import type { ShowItem } from "../data";
import { ShowCard } from "./ShowCard";

type Props = {
  id?: string;
  title: string;
  items: ShowItem[];
  onOpen: (item: ShowItem) => void;
  large?: boolean;
};

export function ContentRow({ id, title, items, onOpen, large }: Props) {
  const rowRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: -1 | 1) => {
    const el = rowRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * (el.clientWidth * 0.75), behavior: "smooth" });
  };

  return (
    <section id={id} className="content-row">
      <h2 className="row-title">{title}</h2>
      <div className="row-container">
        <button
          type="button"
          className="row-arrow left"
          onClick={() => scroll(-1)}
          aria-label="Scroll left"
        >
          ‹
        </button>
        <div ref={rowRef} className="row-slider">
          {items.map((item) => (
            <ShowCard key={item.id} item={item} onOpen={onOpen} large={large} />
          ))}
        </div>
        <button
          type="button"
          className="row-arrow right"
          onClick={() => scroll(1)}
          aria-label="Scroll right"
        >
          ›
        </button>
      </div>
    </section>
  );
}
