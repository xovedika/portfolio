import { motion } from "framer-motion";
import { CosmicBackground } from "./components/CosmicBackground";
import { RealmSection } from "./components/RealmSection";
import {
  achievements,
  activities,
  contact,
  education,
  projects,
  realms,
  skills,
} from "./data";

const accents = ["#a78bfa", "#38bdf8", "#34d399", "#f472b6", "#fbbf24", "#c084fc"];

export default function App() {
  return (
    <div className="app">
      <CosmicBackground />
      <div className="vignette" aria-hidden />

      <nav className="nav">
        <span className="nav-logo">VD</span>
        <div className="nav-links">
          {realms.slice(1).map((r) => (
            <a key={r.id} href={`#${r.id}`}>
              {r.label}
            </a>
          ))}
        </div>
      </nav>

      <main className="drift-container">
        <RealmSection id="hero" realmLabel="Origin" realmIndex={1} accent={accents[0]}>
          <p className="eyebrow">Computer Science · Full Stack · DSA</p>
          <h1 className="hero-title">
            <span className="gradient-text">{contact.name}</span>
          </h1>
          <p className="hero-sub">
            Drifting through code, systems, and multiverses of tech — building real projects
            with Java, React, and everything in between.
          </p>
          <motion.div
            className="hero-cta"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <a className="btn primary" href="#projects">
              Explore Projects
            </a>
            <a className="btn ghost" href={contact.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </motion.div>
          <p className="scroll-hint">Scroll to drift ↓</p>
        </RealmSection>

        <RealmSection
          id="education"
          realmLabel="Academy Realm"
          realmIndex={2}
          accent={accents[1]}
        >
          <h2 className="section-title">Education</h2>
          <div className="card-grid">
            {education.map((item) => (
              <article key={item.school} className="glass-card">
                <div className="card-top">
                  <h3>{item.school}</h3>
                  <span className="pill">{item.score}</span>
                </div>
                <p className="muted">
                  {item.degree}
                  {item.period ? ` · ${item.period}` : ""}
                </p>
                <p className="small">{item.place}</p>
              </article>
            ))}
          </div>
        </RealmSection>

        <RealmSection id="skills" realmLabel="Tech Nexus" realmIndex={3} accent={accents[2]}>
          <h2 className="section-title">Technical Skills</h2>
          <div className="skills-grid">
            {Object.entries(skills).map(([group, items]) => (
              <div key={group} className="glass-card skill-group">
                <h3>{group.replace(/^\w/, (c) => c.toUpperCase())}</h3>
                <div className="tags">
                  {items.map((s) => (
                    <span key={s} className="tag">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </RealmSection>

        <RealmSection
          id="projects"
          realmLabel="Build Dimension"
          realmIndex={4}
          accent={accents[3]}
        >
          <h2 className="section-title">Projects</h2>
          <div className="card-grid projects">
            {projects.map((p) => (
              <article key={p.title} className="glass-card project-card">
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <div className="tags">
                  {p.tech.map((t) => (
                    <span key={t} className="tag accent">
                      {t}
                    </span>
                  ))}
                </div>
                <a className="link-arrow" href={p.link} target="_blank" rel="noreferrer">
                  View on GitHub →
                </a>
              </article>
            ))}
          </div>
        </RealmSection>

        <RealmSection
          id="achievements"
          realmLabel="Victory Lane"
          realmIndex={5}
          accent={accents[4]}
        >
          <h2 className="section-title">Achievements & Activities</h2>
          <div className="two-col">
            <ul className="glass-card list-card">
              {achievements.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
            <ul className="glass-card list-card">
              {activities.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
        </RealmSection>

        <RealmSection id="contact" realmLabel="Signal Point" realmIndex={6} accent={accents[5]}>
          <h2 className="section-title">Open a Portal</h2>
          <p className="contact-lead">Let's connect across this dimension.</p>
          <div className="contact-grid">
            <a className="contact-chip" href={`mailto:${contact.email}`}>
              <span>Email</span>
              {contact.email}
            </a>
            <a className="contact-chip" href={`tel:${contact.phone.replace(/\s/g, "")}`}>
              <span>Phone</span>
              {contact.phone}
            </a>
            <a className="contact-chip" href={contact.linkedin} target="_blank" rel="noreferrer">
              <span>LinkedIn</span>
              /in/vedikadixit09
            </a>
            <a className="contact-chip" href={contact.github} target="_blank" rel="noreferrer">
              <span>GitHub</span>
              @xovedika
            </a>
          </div>
          <p className="footer-note">
            {contact.location} · B.Tech CSE @ LNCT Bhopal
          </p>
        </RealmSection>
      </main>
    </div>
  );
}
