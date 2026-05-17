import { useState } from "react";
import { ContentRow } from "./components/ContentRow";
import { DetailModal } from "./components/DetailModal";
import { Hero } from "./components/Hero";
import { Navbar } from "./components/Navbar";
import { ProfilePicker } from "./components/ProfilePicker";
import {
  achievements,
  activities,
  contact,
  contactShows,
  education,
  projects,
  skills,
  type ShowItem,
} from "./data";

export default function App() {
  const [entered, setEntered] = useState(false);
  const [selected, setSelected] = useState<ShowItem | null>(null);

  if (!entered) {
    return <ProfilePicker onSelect={() => setEntered(true)} />;
  }

  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <div className="rows">
          <ContentRow
            id="projects"
            title="Trending Projects"
            items={projects}
            onOpen={setSelected}
            large
          />
          <ContentRow id="skills" title="Top Skills" items={skills} onOpen={setSelected} />
          <ContentRow
            id="education"
            title="Education & Training"
            items={education}
            onOpen={setSelected}
          />
          <ContentRow
            id="achievements"
            title="Certifications & Wins"
            items={achievements}
            onOpen={setSelected}
          />
          <ContentRow title="Leadership & Activities" items={activities} onOpen={setSelected} />
          <ContentRow id="contact" title="Connect With Me" items={contactShows} onOpen={setSelected} />
        </div>
      </main>
      <footer className="footer">
        <p>
          {contact.name} · {contact.location} · {contact.tagline}
        </p>
        <p className="footer-links">
          <a href={contact.github}>GitHub</a> · <a href={contact.linkedin}>LinkedIn</a> ·{" "}
          <a href={`mailto:${contact.email}`}>Email</a>
        </p>
      </footer>
      <DetailModal item={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
