import React, { useState, useEffect, useCallback } from 'react';
import ContactCard from './ContactCard';
import CallOverlay from './CallOverlay';
import WellbeingCheckIn from './WellbeingCheckIn';
import NotificationBanner from './NotificationBanner';
import { createNotification } from './notifyFamily';
import './FamilyScreen.css';

/*
 * WELLBEING CHECK-IN THRESHOLD
 * ─────────────────────────────
 * Demo value: 30 000 ms  (30 seconds) — easy to trigger during testing.
 * Production: change to 86_400_000 (24 h) or 172_800_000 (48 h).
 */
const CHECKIN_THRESHOLD_MS = 30_000; // 30 s for demo

/**
 * FamilyScreen — Main exported component for the Family Connect + Wellbeing module.
 *
 * Props:
 *   familyContacts  — Array<{ id, name, relation, phone, photoUrl }>
 *   getLastCheckIn  — () => number | null
 *   setLastCheckIn  — (timestamp: number) => void
 *   notifyFamily    — (details: string, options?: object) => notification
 *                     (defaults to createNotification from ./notifyFamily.js)
 */
export default function FamilyScreen({
  familyContacts = [],
  getLastCheckIn,
  setLastCheckIn,
  notifyFamily: notifyFamilyProp,
  onBack,
  banners: bannersProp,
  setBanners: setBannersProp,
  callingContact: callingContactProp,
  setCallingContact: setCallingContactProp,
}) {
  // Use the prop if provided, otherwise fall back to our own createNotification
  const notifyFamily = notifyFamilyProp || createNotification;

  // ── State ──────────────────────────────────────────────────────
  const [showWellbeing, setShowWellbeing] = useState(false);
  
  const [localBanners, setLocalBanners] = useState([]);
  const banners = bannersProp || localBanners;
  const setBanners = setBannersProp || setLocalBanners;

  const [localCallingContact, setLocalCallingContact] = useState(null);
  const callingContact = callingContactProp !== undefined ? callingContactProp : localCallingContact;
  const setCallingContact = setCallingContactProp || setLocalCallingContact;

  // ── Helpers ────────────────────────────────────────────────────
  const pushBanner = useCallback((details, options = {}) => {
    const notification = notifyFamily(details, options);
    setBanners(prev => [notification, ...prev]);
    return notification;
  }, [notifyFamily]);

  const dismissBanner = useCallback((id) => {
    setBanners(prev => prev.filter(b => b.id !== id));
  }, []);

  // ── Wellbeing check on mount ───────────────────────────────────
  useEffect(() => {
    if (!getLastCheckIn) return;
    const last = getLastCheckIn();
    const now = Date.now();

    if (last === null || (now - last) > CHECKIN_THRESHOLD_MS) {
      // Small delay so the UI has time to render before overlay
      const timer = setTimeout(() => setShowWellbeing(true), 600);
      return () => clearTimeout(timer);
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // ── Handlers ───────────────────────────────────────────────────
  const handleCall = (contact) => {
    setCallingContact(contact);
  };

  const handleCallClose = () => {
    setCallingContact(null);
  };

  const handleFeelFine = () => {
    if (setLastCheckIn) setLastCheckIn(Date.now());
    setShowWellbeing(false);
    pushBanner('Check-in completed — feeling good!', { type: 'info' });
  };

  const handleNeedHelp = () => {
    if (setLastCheckIn) setLastCheckIn(Date.now());
    setShowWellbeing(false);
    pushBanner('User needs help', { type: 'emergency' });
  };

  /** DEV-ONLY: Simulate 2 days with no check-in */
  const handleSimulateNoCheckIn = () => {
    pushBanner(
      'No check-in from user in 2 days — Family notified',
      { type: 'emergency' }
    );
    // Also fire the generic notifyFamily call
    notifyFamily('Wellbeing check missed', { type: 'warning' });
  };

  // Primary contact name for header
  const primaryContact = familyContacts[0];

  return (
    <div className="family-screen">
      {/* ── Notification banners (stacked at top) ─── */}
      <div className="banner-stack">
        {banners.map(b => (
          <NotificationBanner
            key={b.id}
            notification={b}
            onDismiss={() => dismissBanner(b.id)}
          />
        ))}
      </div>

      {/* ── Header ─── */}
      <header className="family-header">
        {onBack && (
          <button 
            className="family-back-btn" 
            onClick={onBack} 
            aria-label="Go back to Home"
          >
            <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
            <span>Back</span>
          </button>
        )}
        <div className="family-header-text">
          <h1 className="family-title">Family Connect</h1>
          <p className="family-subtitle">Your loved ones, one tap away</p>
        </div>
        <div className="family-header-badge">
          <span className="badge-count">{familyContacts.length}</span>
        </div>
      </header>

      {/* ── Contact Grid ─── */}
      <section className="contact-grid" aria-label="Family contacts">
        {familyContacts.map(contact => (
          <ContactCard
            key={contact.id}
            contact={contact}
            onCall={handleCall}
          />
        ))}
      </section>

      {/* ── Dev-only demo trigger ─── */}
      <div className="dev-toolbar">
        <button
          className="dev-btn"
          onClick={handleSimulateNoCheckIn}
          title="Dev only — simulates a missed wellbeing check-in"
        >
          ⚙️ Simulate 2 days no check-in
        </button>
      </div>

      {/* ── Wellbeing check-in overlay ─── */}
      {showWellbeing && (
        <WellbeingCheckIn
          onFine={handleFeelFine}
          onNeedHelp={handleNeedHelp}
        />
      )}

      {/* ── Call overlay ─── */}
      {callingContact && (
        <CallOverlay
          contact={callingContact}
          onClose={handleCallClose}
        />
      )}
    </div>
  );
}
