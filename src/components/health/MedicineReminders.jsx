import React, { useState } from "react";
import "./health.css";

export default function MedicineReminders({ reminders }) {
  const [toggles, setToggles] = useState(() =>
    Object.fromEntries(reminders.map((r) => [r.id, true]))
  );

  const toggle = (id) =>
    setToggles((prev) => ({ ...prev, [id]: !prev[id] }));

  // Sort by time
  const sorted = [...reminders].sort((a, b) => {
    const toMins = (t) => {
      const [time, ampm] = t.split(" ");
      let [h, m] = time.split(":").map(Number);
      if (ampm === "PM" && h !== 12) h += 12;
      if (ampm === "AM" && h === 12) h = 0;
      return h * 60 + m;
    };
    return toMins(a.time) - toMins(b.time);
  });

  const activeCount = Object.values(toggles).filter(Boolean).length;

  return (
    <div className="screen-container">
      <h1 className="screen-title">💊 Medicine Reminders</h1>
      <p className="screen-subtitle">
        {activeCount} of {reminders.length} reminders active today
      </p>

      <div className="reminder-list" role="list">
        {sorted.map((med) => {
          const isOn = toggles[med.id];
          return (
            <div
              key={med.id}
              className={`reminder-card ${isOn ? "reminder-active" : "reminder-inactive"}`}
              role="listitem"
              aria-label={`${med.name} reminder at ${med.time}`}
            >
              <div
                className="reminder-color-bar"
                style={{ backgroundColor: isOn ? med.color : "#999" }}
                aria-hidden="true"
              />
              <div className="reminder-body">
                <div className="reminder-time-row">
                  <span className="reminder-time">{med.time}</span>
                  <label
                    className="toggle-switch"
                    htmlFor={`toggle-${med.id}`}
                    aria-label={`${isOn ? "Disable" : "Enable"} reminder for ${med.name}`}
                  >
                    <input
                      id={`toggle-${med.id}`}
                      type="checkbox"
                      checked={isOn}
                      onChange={() => toggle(med.id)}
                    />
                    <span className="toggle-slider" />
                  </label>
                </div>
                <p className="reminder-name">{med.name}</p>
                <p className="reminder-dosage">Dose: {med.dosage}</p>
                <p className="reminder-note">💡 {med.note}</p>
                {isOn && (
                  <span className="reminder-status-badge active-badge">🔔 Reminder ON</span>
                )}
                {!isOn && (
                  <span className="reminder-status-badge inactive-badge">🔕 Reminder OFF</span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="reminder-tip" role="note">
        <span>ℹ️</span>
        <span>Tap the toggle to turn a reminder on or off</span>
      </div>
    </div>
  );
}
