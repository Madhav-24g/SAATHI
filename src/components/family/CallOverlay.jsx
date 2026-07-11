import React, { useEffect, useState } from 'react';

/**
 * CallOverlay — Simulated call screen
 *
 * Shows "Calling [name]…" for 2 seconds, then "Call ended".
 *
 * Props:
 *   contact   — { name, photoUrl, phone }
 *   onClose   — () => void
 */
export default function CallOverlay({ contact, onClose }) {
  const [phase, setPhase] = useState('calling'); // 'calling' | 'ended'

  useEffect(() => {
    if (phase === 'calling') {
      const timer = setTimeout(() => setPhase('ended'), 2000);
      return () => clearTimeout(timer);
    }
  }, [phase]);

  return (
    <div className="call-overlay" role="dialog" aria-label={`Call with ${contact.name}`}>
      {/* Animated rings behind avatar */}
      <div className="call-rings">
        {phase === 'calling' && (
          <>
            <div className="call-ring call-ring-1" />
            <div className="call-ring call-ring-2" />
            <div className="call-ring call-ring-3" />
          </>
        )}
      </div>

      {/* Avatar */}
      <img
        src={contact.photoUrl}
        alt={contact.name}
        className="call-avatar"
      />

      {/* Status */}
      <h2 className="call-name">{contact.name}</h2>

      {phase === 'calling' ? (
        <p className="call-status call-status--active">
          <span className="call-dots">
            <span>.</span><span>.</span><span>.</span>
          </span>
          Calling{' '}
        </p>
      ) : (
        <p className="call-status call-status--ended">Call ended</p>
      )}

      <p className="call-phone">{contact.phone}</p>

      {/* Action buttons */}
      <div className="call-actions">
        {phase === 'calling' ? (
          <button
            className="call-end-btn"
            onClick={() => setPhase('ended')}
            aria-label="End call"
          >
            <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
              <path d="M12 9c-1.6 0-3.15.25-4.6.72v3.1c0 .39-.23.74-.56.9-.98.49-1.87 1.12-2.66 1.85-.18.18-.43.28-.7.28-.28 0-.53-.11-.71-.29L.29 13.08a.956.956 0 0 1-.29-.7c0-.28.11-.53.29-.71C3.34 8.78 7.46 7 12 7s8.66 1.78 11.71 4.67c.18.18.29.43.29.71 0 .28-.11.53-.29.71l-2.48 2.48c-.18.18-.43.29-.71.29-.27 0-.52-.1-.7-.28a11.27 11.27 0 0 0-2.67-1.85.996.996 0 0 1-.56-.9v-3.1C15.15 9.25 13.6 9 12 9z"/>
            </svg>
          </button>
        ) : (
          <button
            className="call-dismiss-btn"
            onClick={onClose}
          >
            Done
          </button>
        )}
      </div>
    </div>
  );
}
