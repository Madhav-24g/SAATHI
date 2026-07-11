import React, { useState } from "react";
import "./health.css";

const StarIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="#f1c40f" aria-hidden="true">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

const LanguageIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <line x1="2" y1="12" x2="22" y2="12" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </svg>
);

const CalendarIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

export default function DoctorList({ doctors, onSelectDoctor, preferredDoctor }) {
  const [selectedSpecialty, setSelectedSpecialty] = useState("All");

  const specialties = ["All", ...new Set(doctors.map((d) => d.specialty))];
  const filtered =
    selectedSpecialty === "All"
      ? doctors
      : doctors.filter((d) => d.specialty === selectedSpecialty);

  return (
    <div className="screen-container">
      <h1 className="screen-title">👨‍⚕️ Our Doctors</h1>
      <p className="screen-subtitle">Choose a doctor and book your appointment</p>

      {/* Preferred Doctor Shortcut */}
      {preferredDoctor && (
        <button
          className="preferred-doctor-btn"
          onClick={() => onSelectDoctor(preferredDoctor)}
          aria-label={`Book again with ${preferredDoctor.name}`}
        >
          <span className="preferred-icon">⭐</span>
          <div className="preferred-text">
            <span className="preferred-label">Your Preferred Doctor</span>
            <span className="preferred-name">Book with {preferredDoctor.name} again</span>
          </div>
          <span className="preferred-arrow">›</span>
        </button>
      )}

      {/* Specialty Filter */}
      <div className="filter-row" role="group" aria-label="Filter by specialty">
        {specialties.map((s) => (
          <button
            key={s}
            className={`filter-chip ${selectedSpecialty === s ? "active" : ""}`}
            onClick={() => setSelectedSpecialty(s)}
            aria-pressed={selectedSpecialty === s}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Doctor Cards */}
      <div className="doctor-list">
        {filtered.map((doc) => (
          <article key={doc.id} className="doctor-card" aria-label={`Doctor card for ${doc.name}`}>
            <div className="doctor-avatar" aria-hidden="true">
              {doc.name.charAt(3).toUpperCase()}
            </div>
            <div className="doctor-info">
              <h2 className="doctor-name">{doc.name}</h2>
              <p className="doctor-specialty">{doc.specialty}</p>
              <p className="doctor-hospital">🏥 {doc.hospital}</p>
              <div className="doctor-meta">
                <span className="doctor-rating">
                  <StarIcon /> {doc.rating}
                </span>
                <span className="doctor-exp">🩺 {doc.experience}</span>
              </div>
              <div className="doctor-languages">
                <LanguageIcon />
                <span>{doc.language.join(", ")}</span>
              </div>
              <div className="doctor-slot">
                <CalendarIcon />
                <span>
                  Next: <strong>{doc.nextSlot}</strong>
                </span>
              </div>
              <button
                className="book-btn"
                onClick={() => onSelectDoctor(doc)}
                aria-label={`Book appointment with ${doc.name}`}
              >
                Book Appointment
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
