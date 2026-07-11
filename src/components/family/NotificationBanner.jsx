import React, { useEffect, useState } from 'react';

/**
 * NotificationBanner — Reusable toast/banner component
 *
 * Props:
 *   notification  — { id, message, type: 'info'|'warning'|'emergency' }
 *   onDismiss     — () => void
 *   duration      — auto-dismiss ms (default 4000, 0 = manual only)
 */
export default function NotificationBanner({ notification, onDismiss, duration = 4000 }) {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (!notification || duration === 0) return;
    const timer = setTimeout(() => {
      setExiting(true);
      setTimeout(onDismiss, 350);
    }, duration);
    return () => clearTimeout(timer);
  }, [notification, duration, onDismiss]);

  if (!notification) return null;

  const typeClass =
    notification.type === 'emergency' ? 'banner--emergency'
    : notification.type === 'warning' ? 'banner--warning'
    : 'banner--info';

  const icon =
    notification.type === 'emergency' ? '🚨'
    : notification.type === 'warning'  ? '⚠️'
    : '✅';

  return (
    <div
      className={`notification-banner ${typeClass} ${exiting ? 'banner--exit' : ''}`}
      onClick={() => { setExiting(true); setTimeout(onDismiss, 350); }}
      role="alert"
      aria-live="assertive"
    >
      <span className="banner-icon">{icon}</span>
      <p className="banner-message">{notification.message}</p>
      <button className="banner-close" aria-label="Dismiss notification">✕</button>
    </div>
  );
}
