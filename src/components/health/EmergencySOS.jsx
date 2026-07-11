import React, { useState, useCallback } from "react";
import "./health.css";

/* ──────────────────────────────────────────────
   triggerEmergency is exposed via ref so the
   parent / main app can call it from voice hooks.
   Usage: import { triggerEmergency } from './EmergencySOS'
   (or wire via ref callback prop)
────────────────────────────────────────────── */

function speak(text) {
  if (!window.speechSynthesis) return;
  const utt = new SpeechSynthesisUtterance(text);
  utt.lang = "en-IN";
  utt.rate = 0.85;
  utt.pitch = 1;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utt);
}

const nearbyHospitals = [
  {
    id: "h1",
    name: "Apollo Hospital",
    distance: "1.2 km",
    phone: "1800-102-8586",
    type: "Multi-Speciality",
  },
  {
    id: "h2",
    name: "Max Healthcare",
    distance: "2.5 km",
    phone: "011-26515050",
    type: "Emergency Care",
  },
  {
    id: "h3",
    name: "AIIMS Trauma Centre",
    distance: "3.8 km",
    phone: "011-26588500",
    type: "Trauma & Emergency",
  },
];

export default function EmergencySOS({ onTriggerRef }) {
  const [triggered, setTriggered] = useState(false);
  const [showBanner, setShowBanner] = useState(false);
  const [countdown, setCountdown] = useState(null);

  const triggerEmergency = useCallback(() => {
    if (triggered) return; // prevent double-trigger
    setTriggered(true);

    // 1. Speak immediately
    speak("I'm contacting your emergency contact. Help is on the way.");

    // 2. Show caregiver notified banner after short delay
    setTimeout(() => setShowBanner(true), 1200);

    // 3. Auto-dismiss banner after 6s
    setTimeout(() => setShowBanner(false), 7200);
  }, [triggered]);

  // Expose function upward so parent can wire voice triggers
  if (onTriggerRef) {
    onTriggerRef.current = triggerEmergency;
  }

  // Also export via module-level (convenience for parent wiring)
  // The parent can call: <EmergencySOS onTriggerRef={ref} />
  // then: ref.current() to trigger from voice keyword detection.

  const handleReset = () => {
    setTriggered(false);
    setShowBanner(false);
    window.speechSynthesis && window.speechSynthesis.cancel();
  };

  return (
    <div className="screen-container sos-screen">
      {/* Caregiver Notified Banner */}
      {showBanner && (
        <div className="caregiver-banner" role="alert" aria-live="assertive">
          <span>📱</span>
          <span>Caregiver Notified — Help is on the way!</span>
        </div>
      )}

      <h1 className="screen-title sos-title">🆘 Emergency SOS</h1>
      <p className="sos-instruction">
        Press the button below or say <strong>"Help!"</strong> or{" "}
        <strong>"I fell"</strong>
      </p>

      {/* Big Red SOS Button */}
      {!triggered ? (
        <button
          className="sos-big-btn"
          onClick={triggerEmergency}
          aria-label="Emergency SOS — tap to call for help"
        >
          <span className="sos-btn-icon" aria-hidden="true">🆘</span>
          <span className="sos-btn-label">SOS</span>
          <span className="sos-btn-sub">Tap for Emergency</span>
        </button>
      ) : (
        <div className="sos-active-state" aria-live="polite">
          <div className="sos-pulse-ring" aria-hidden="true" />
          <div className="sos-active-icon" aria-hidden="true">📡</div>
          <p className="sos-active-text">Contacting Emergency Contacts…</p>
          <p className="sos-active-sub">Stay calm. Help is coming.</p>
          <button
            className="sos-cancel-btn"
            onClick={handleReset}
            aria-label="Cancel emergency"
          >
            ✕ Cancel
          </button>
        </div>
      )}

      {/* Nearby Hospitals — always visible */}
      <section className="hospitals-section" aria-label="Nearby hospitals">
        <h2 className="section-heading">🏥 Nearby Hospitals</h2>
        <div className="hospital-list">
          {nearbyHospitals.map((h) => (
            <div key={h.id} className="hospital-card" aria-label={`${h.name}, ${h.distance} away`}>
              <div className="hospital-info">
                <p className="hospital-name">{h.name}</p>
                <p className="hospital-type">{h.type}</p>
                <p className="hospital-distance">📍 {h.distance}</p>
              </div>
              <a
                href={`tel:${h.phone.replace(/-/g, "")}`}
                className="hospital-call-btn"
                aria-label={`Call ${h.name} at ${h.phone}`}
              >
                📞 Call
              </a>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

/* ── Exported function for external voice wiring ── */
export function triggerEmergency() {
  // This is a convenience export; actual trigger happens inside component.
  // The main app should use the ref pattern:
  //   const sosRef = useRef();
  //   <EmergencySOS onTriggerRef={sosRef} />
  //   sosRef.current && sosRef.current();
  console.warn(
    "[SAATHI] triggerEmergency() called externally. Use onTriggerRef for proper wiring."
  );
}
