import type { CSSProperties } from "react";
import { profiles } from "../data";

type Props = {
  onSelect: () => void;
};

export function ProfilePicker({ onSelect }: Props) {
  return (
    <div className="profile-screen">
      <h1 className="profile-heading">Who's watching?</h1>
      <div className="profile-grid">
        {profiles.map((p) => (
          <button
            key={p.id}
            type="button"
            className="profile-card"
            onClick={onSelect}
            style={{ "--profile-color": p.color } as CSSProperties}
          >
            <span className="profile-avatar" style={{ background: p.color }}>
              {p.emoji}
            </span>
            <span className="profile-name">{p.label}</span>
          </button>
        ))}
        <button type="button" className="profile-card add-profile" onClick={onSelect}>
          <span className="profile-avatar add">+</span>
          <span className="profile-name">Add Profile</span>
        </button>
      </div>
      <button type="button" className="manage-btn" onClick={onSelect}>
        Manage Profiles
      </button>
    </div>
  );
}
