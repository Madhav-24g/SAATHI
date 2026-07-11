import React from 'react';

/**
 * WellbeingCheckIn — Full-screen gentle wellbeing prompt
 *
 * Shown when the last check-in exceeds the configured threshold.
 *
 * Props:
 *   onFine      — () => void   (user taps "Yes, I'm fine")
 *   onNeedHelp  — () => void   (user taps "I need help")
 */
export default function WellbeingCheckIn({ onFine, onNeedHelp }) {
  return (
    <div className="wellbeing-overlay" role="dialog" aria-label="Daily wellbeing check-in">
      <div className="wellbeing-content">
        {/* Greeting icon */}
        <div className="wellbeing-emoji" aria-hidden="true">🌞</div>

        <h1 className="wellbeing-title">Good to see you!</h1>
        <p className="wellbeing-subtitle">How are you feeling today?</p>

        <div className="wellbeing-actions">
          <button
            className="wellbeing-btn wellbeing-btn--fine"
            onClick={onFine}
          >
            <span className="wellbeing-btn-icon">😊</span>
            <span className="wellbeing-btn-label">Yes, I'm fine</span>
          </button>

          <button
            className="wellbeing-btn wellbeing-btn--help"
            onClick={onNeedHelp}
          >
            <span className="wellbeing-btn-icon">🤝</span>
            <span className="wellbeing-btn-label">I need help</span>
          </button>
        </div>

        <p className="wellbeing-note">
          Your family cares about you 💛
        </p>
      </div>
    </div>
  );
}
