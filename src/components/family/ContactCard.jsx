import React from 'react';

/**
 * ContactCard — Large, senior-friendly contact card
 *
 * Props:
 *   contact  — { id, name, relation, phone, photoUrl }
 *   onCall   — (contact) => void
 */
export default function ContactCard({ contact, onCall }) {
  return (
    <div className="contact-card" tabIndex={0}>
      {/* Avatar */}
      <div className="contact-avatar-wrap">
        <img
          src={contact.photoUrl}
          alt={`${contact.name}'s photo`}
          className="contact-avatar"
          loading="lazy"
        />
        <div className="contact-avatar-ring" />
      </div>

      {/* Info */}
      <h3 className="contact-name">{contact.name}</h3>
      <span className="contact-relation">{contact.relation}</span>

      {/* Call button */}
      <button
        className="contact-call-btn"
        onClick={() => onCall(contact)}
        aria-label={`Call ${contact.name}`}
      >
        <svg
          className="call-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          width="26"
          height="26"
        >
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
        <span>Call</span>
      </button>
    </div>
  );
}
