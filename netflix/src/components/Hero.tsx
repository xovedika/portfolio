import { contact, hero } from "../data";

export function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-backdrop" aria-hidden />
      <div className="hero-content">
        <p className="hero-brand">VEDIKAFLIX ORIGINAL</p>
        <h1 className="hero-title">{hero.title}</h1>
        <div className="hero-meta">
          <span className="match">{hero.match}</span>
          <span>{hero.year}</span>
          <span className="rating-badge">{hero.rating}</span>
          <span>{hero.seasons}</span>
        </div>
        <p className="hero-desc">{hero.description}</p>
        <div className="hero-buttons">
          <a className="btn-play" href="#projects">
            <span className="play-icon">▶</span> Play
          </a>
          <a className="btn-info" href={`mailto:${contact.email}`}>
            <span className="info-icon">ⓘ</span> Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}
