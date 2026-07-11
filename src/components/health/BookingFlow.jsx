import React, { useState } from "react";
import "./health.css";

/* ─── Booking Flow States ───
   "confirm"   → show appointment details + Confirm button
   "notify"    → success + "inform your son?" prompt
   "done"      → final done state
*/

export default function BookingFlow({ doctor, onBack, onBookingComplete, notifyFamily, setMemory }) {
  const [step, setStep] = useState("confirm"); // "confirm" | "notify" | "done"
  const [notified, setNotified] = useState(false);

  const appointmentDetails = {
    doctor: doctor.name,
    specialty: doctor.specialty,
    hospital: doctor.hospital,
    slot: doctor.nextSlot,
    patientName: "Rajesh Kumar",  // mock patient
    appointmentId: `APT-${Math.floor(Math.random() * 90000) + 10000}`,
  };

  const handleConfirm = () => {
    // Save this doctor as preferred in memory
    if (setMemory) setMemory("preferredDoctor", JSON.stringify(doctor));
    setStep("notify");
  };

  const handleNotifyYes = () => {
    if (notifyFamily) notifyFamily(appointmentDetails);
    setNotified(true);
    setStep("done");
  };

  const handleNotifyNo = () => {
    setStep("done");
  };

  /* ── STEP: Confirm Appointment ── */
  if (step === "confirm") {
    return (
      <div className="screen-container">
        <button className="back-btn" onClick={onBack} aria-label="Go back to doctor list">
          ← Back
        </button>
        <h1 className="screen-title">📋 Confirm Appointment</h1>

        <div className="confirmation-card" aria-label="Appointment confirmation details">
          <div className="confirm-row">
            <span className="confirm-label">Doctor</span>
            <span className="confirm-value">{appointmentDetails.doctor}</span>
          </div>
          <div className="confirm-divider" />
          <div className="confirm-row">
            <span className="confirm-label">Specialty</span>
            <span className="confirm-value">{appointmentDetails.specialty}</span>
          </div>
          <div className="confirm-divider" />
          <div className="confirm-row">
            <span className="confirm-label">Hospital</span>
            <span className="confirm-value">{appointmentDetails.hospital}</span>
          </div>
          <div className="confirm-divider" />
          <div className="confirm-row">
            <span className="confirm-label">Date & Time</span>
            <span className="confirm-value confirm-slot">{appointmentDetails.slot}</span>
          </div>
          <div className="confirm-divider" />
          <div className="confirm-row">
            <span className="confirm-label">Patient</span>
            <span className="confirm-value">{appointmentDetails.patientName}</span>
          </div>
        </div>

        <div className="confirm-note" role="note">
          🔔 A reminder will be sent 1 hour before your appointment.
        </div>

        <button className="primary-btn confirm-btn" onClick={handleConfirm} aria-label="Confirm appointment">
          ✅ Confirm Appointment
        </button>
        <button className="secondary-btn" onClick={onBack} aria-label="Cancel and go back">
          Cancel
        </button>
      </div>
    );
  }

  /* ── STEP: Notify Family ── */
  if (step === "notify") {
    return (
      <div className="screen-container center-screen">
        <div className="success-badge" aria-label="Appointment booked successfully">✅</div>
        <h1 className="screen-title success-title">Appointment Booked!</h1>
        <p className="success-subtitle">
          Your appointment with <strong>{doctor.name}</strong> is confirmed for{" "}
          <strong>{doctor.nextSlot}</strong>.
        </p>

        <div className="notify-card" aria-label="Inform family prompt">
          <div className="notify-icon" aria-hidden="true">👨‍👩‍👦</div>
          <p className="notify-question">
            Would you like to inform your son about this appointment?
          </p>
          <div className="notify-btns">
            <button
              className="notify-yes-btn"
              onClick={handleNotifyYes}
              aria-label="Yes, notify my son"
            >
              👍 Yes, Inform
            </button>
            <button
              className="notify-no-btn"
              onClick={handleNotifyNo}
              aria-label="No, skip notification"
            >
              No, Skip
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* ── STEP: Done ── */
  return (
    <div className="screen-container center-screen">
      <div className="success-badge done-badge" aria-live="polite">🎉</div>
      <h1 className="screen-title success-title">All Done!</h1>
      {notified ? (
        <p className="success-subtitle">
          Your son has been notified. See you at {doctor.hospital}!
        </p>
      ) : (
        <p className="success-subtitle">
          Your appointment is saved. See you at {doctor.hospital}!
        </p>
      )}
      <div className="appt-summary-box">
        <p>🗓 <strong>{appointmentDetails.slot}</strong></p>
        <p>🏥 {appointmentDetails.hospital}</p>
        <p>🆔 {appointmentDetails.appointmentId}</p>
      </div>
      <button className="primary-btn" onClick={onBookingComplete} aria-label="Return to health home">
        Back to Health Home
      </button>
    </div>
  );
}
