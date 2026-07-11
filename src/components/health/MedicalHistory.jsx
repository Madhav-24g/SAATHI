import React, { useState } from "react";
import "./health.css";

export default function MedicalHistory({ prescriptions }) {
  const [expanded, setExpanded] = useState(null);

  const toggle = (id) => setExpanded((prev) => (prev === id ? null : id));

  return (
    <div className="screen-container">
      <h1 className="screen-title">📁 Medical History</h1>
      <p className="screen-subtitle">Your past prescriptions & visits</p>

      <div className="history-list" role="list">
        {prescriptions.map((rx) => {
          const isOpen = expanded === rx.id;
          return (
            <article
              key={rx.id}
              className={`history-card ${isOpen ? "history-open" : ""}`}
              role="listitem"
              aria-label={`Prescription from ${rx.date}`}
            >
              {/* Card Header */}
              <button
                className="history-header"
                onClick={() => toggle(rx.id)}
                aria-expanded={isOpen}
                aria-controls={`history-body-${rx.id}`}
              >
                <div className="history-date-badge" aria-hidden="true">
                  📅<span>{rx.date}</span>
                </div>
                <div className="history-header-info">
                  <p className="history-doctor">{rx.doctor}</p>
                  <p className="history-hospital">{rx.hospital}</p>
                </div>
                <span className="history-chevron" aria-hidden="true">
                  {isOpen ? "▲" : "▼"}
                </span>
              </button>

              {/* Card Body */}
              {isOpen && (
                <div
                  id={`history-body-${rx.id}`}
                  className="history-body"
                  aria-label="Prescription details"
                >
                  <div className="history-detail-row">
                    <span className="history-detail-label">Diagnosis</span>
                    <span className="history-diagnosis">{rx.diagnosis}</span>
                  </div>
                  <div className="history-detail-row">
                    <span className="history-detail-label">Medicines</span>
                    <ul className="history-medicines" aria-label="Medicines prescribed">
                      {rx.medicines.map((m, i) => (
                        <li key={i}>💊 {m}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="history-detail-row">
                    <span className="history-detail-label">Follow-up</span>
                    <span className="history-followup">📆 {rx.followUp}</span>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
