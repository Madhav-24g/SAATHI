import React, { useState, useCallback, useEffect, useRef } from 'react';
import { FamilyScreen, createNotification } from './components/family';
import { familyContacts, getLastCheckIn, setLastCheckIn, getMemory, setMemory } from './store';
import Dashboard from './components/Dashboard';
import HealthScreen from './components/health/HealthScreen';
import { doctors } from './components/health/data/mockData';
import SchemesScreen from './components/schemes/SchemesScreen';
import FeedScreen from './components/feed/FeedScreen';
import SplashScreen from './components/SplashScreen';
import VoiceButton from './components/VoiceButton';
import WellbeingCheckIn from './components/family/WellbeingCheckIn';

// ── UI Labels per language ─────────────────────────────────────────────────
const NAV_LABELS = {
  en: { home: 'Home', health: 'Health', family: 'Family', schemes: 'Schemes', feed: 'Feed' },
  hi: { home: 'होम', health: 'स्वास्थ्य', family: 'परिवार', schemes: 'योजनाएं', feed: 'फ़ीड' },
  te: { home: 'హోమ్', health: 'ఆరోగ్యం', family: 'కుటుంబం', schemes: 'పథకాలు', feed: 'ఫీడ్' },
};

export default function App() {
  const [showSplash, setShowSplash]     = useState(true);
  const [currentScreen, setCurrentScreen] = useState('home');
  const [banners, setBanners]           = useState([]);
  const [callingContact, setCallingContact] = useState(null);
  const [showWellbeing, setShowWellbeing]   = useState(false);
  const [lang, setLang]                 = useState('en');   // 'en' | 'hi' | 'te'
  const [theme, setTheme]               = useState('dark'); // 'dark' | 'light'
  const feedRef = useRef(null);

  // ── Apply theme to <html> data-attribute ──────────────────────────────
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // ── Wellbeing check after splash ──────────────────────────────────────
  useEffect(() => {
    if (showSplash) return;
    const last = getLastCheckIn();
    const THRESHOLD = 30_000; // 30s demo
    if (last === null || Date.now() - last > THRESHOLD) {
      const t = setTimeout(() => setShowWellbeing(true), 800);
      return () => clearTimeout(t);
    }
  }, [showSplash]);

  // ── Global notify helper ───────────────────────────────────────────────
  const notifyFamily = useCallback((details, options = {}) => {
    let msg = '';
    if (details && typeof details === 'object') {
      msg = `Appointment booked with ${details.doctor} (${details.specialty}) at ${details.hospital} for ${details.slot}`;
    } else {
      msg = String(details);
    }
    const primaryName = familyContacts[0]?.name || 'Rahul';
    const notification = createNotification(msg, { contactName: primaryName, ...options });
    setBanners(prev => [notification, ...prev]);
    return notification;
  }, []);

  // ── Wellbeing handlers ─────────────────────────────────────────────────
  const handleFeelFine = () => {
    setLastCheckIn(Date.now());
    setShowWellbeing(false);
    notifyFamily('Daily wellbeing check-in completed — feeling good!', { type: 'info' });
  };

  const handleNeedHelp = () => {
    setLastCheckIn(Date.now());
    setShowWellbeing(false);
    notifyFamily('User requested help via wellbeing check-in!', { type: 'emergency' });
    setCurrentScreen('health-emergency');
  };

  // ── SOS ───────────────────────────────────────────────────────────────
  const triggerSos = useCallback(() => {
    notifyFamily('🆘 Emergency SOS Triggered! Help is needed immediately.', { type: 'emergency' });
    setCurrentScreen('health-emergency');
  }, [notifyFamily]);

  // ── Auto-book first available doctor ──────────────────────────────────
  const handleAutoBook = useCallback(() => {
    const doc = doctors[0];
    setTimeout(() => {
      setCurrentScreen('health-doctors');
      setTimeout(() => {
        notifyFamily({
          doctor: doc.name,
          specialty: doc.specialty,
          hospital: doc.hospital,
          slot: doc.nextSlot,
        }, { type: 'info' });
      }, 1500);
    }, 500);
  }, [notifyFamily]);

  // ── Play devotional song on Feed tab ──────────────────────────────────
  const handlePlaySong = useCallback(() => {
    setCurrentScreen('feed');
    if (feedRef.current?.playFirstDevotional) {
      setTimeout(() => feedRef.current.playFirstDevotional(), 800);
    }
  }, []);

  // ── Active tab helper ──────────────────────────────────────────────────
  const getActiveTabId = () => {
    if (currentScreen === 'home') return 'home';
    if (currentScreen.startsWith('health')) return 'health';
    if (currentScreen === 'family') return 'family';
    if (currentScreen === 'schemes') return 'schemes';
    if (currentScreen === 'feed') return 'feed';
    return 'home';
  };

  // ── Render active screen ───────────────────────────────────────────────
  const renderScreen = () => {
    switch (true) {
      case currentScreen === 'home':
        return (
          <Dashboard
            onNavigate={setCurrentScreen}
            getLastCheckIn={getLastCheckIn}
            contactsCount={familyContacts.length}
            onTriggerSos={triggerSos}
            lang={lang}
          />
        );
      case currentScreen.startsWith('health'):
        return (
          <HealthScreen
            doctors={doctors}
            notifyFamily={notifyFamily}
            getMemory={getMemory}
            setMemory={setMemory}
            initialTab={currentScreen.split('-')[1] || 'doctors'}
          />
        );
      case currentScreen === 'family':
        return (
          <FamilyScreen
            familyContacts={familyContacts}
            getLastCheckIn={getLastCheckIn}
            setLastCheckIn={setLastCheckIn}
            notifyFamily={notifyFamily}
            onBack={() => setCurrentScreen('home')}
            banners={banners}
            setBanners={setBanners}
            callingContact={callingContact}
            setCallingContact={setCallingContact}
          />
        );
      case currentScreen === 'schemes':
        return <SchemesScreen lang={lang} />;
      case currentScreen === 'feed':
        return <FeedScreen ref={feedRef} lang={lang} />;
      default:
        return null;
    }
  };

  if (showSplash) return <SplashScreen onFinish={() => setShowSplash(false)} />;

  const activeTabId = getActiveTabId();
  const NL = NAV_LABELS[lang] || NAV_LABELS.en;

  const TABS = [
    { id: 'home',    label: NL.home,    icon: '🏠' },
    { id: 'health',  label: NL.health,  icon: '💊' },
    { id: 'family',  label: NL.family,  icon: '👨‍👩‍👧‍👦' },
    { id: 'schemes', label: NL.schemes, icon: '🏛️' },
    { id: 'feed',    label: NL.feed,    icon: '📰' },
  ];

  return (
    <div className="phone-frame" role="main">
      <div className="phone-status-bar" aria-hidden="true" />

      {/* ── Language Selector ── */}
      <div className="lang-selector-bar">
        {['en', 'hi', 'te'].map(l => (
          <button
            key={l}
            className={`lang-btn ${lang === l ? 'active' : ''}`}
            onClick={() => setLang(l)}
            aria-label={`Switch language to ${l}`}
          >
            {l === 'en' ? 'EN' : l === 'hi' ? 'हि' : 'తె'}
          </button>
        ))}
      </div>

      {/* ── Theme Toggle ── */}
      <button
        className="theme-toggle-btn"
        onClick={() => setTheme(t => t === 'dark' ? 'light' : 'dark')}
        aria-label="Toggle light/dark theme"
      >
        {theme === 'dark' ? '☀️' : '🌙'}
      </button>

      {/* ── Content area ── */}
      <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', position: 'relative' }}>
        {renderScreen()}
      </div>

      {/* ── Voice Assistant (persistent, stays open) ── */}
      <VoiceButton
        lang={lang}
        currentScreen={currentScreen}
        onNavigate={setCurrentScreen}
        onCallContact={setCallingContact}
        onTriggerSos={triggerSos}
        onAutoBook={handleAutoBook}
        onPlaySong={handlePlaySong}
        familyContacts={familyContacts}
      />

      {/* ── Global Wellbeing Modal ── */}
      {showWellbeing && (
        <WellbeingCheckIn onFine={handleFeelFine} onNeedHelp={handleNeedHelp} />
      )}

      {/* ── Bottom Nav ── */}
      <nav className="bottom-nav" aria-label="Main navigation">
        {TABS.map(tab => {
          const isActive = tab.id === activeTabId;
          return (
            <button
              key={tab.id}
              id={`nav-${tab.id}`}
              className={`nav-tab${isActive ? ' active' : ''}`}
              onClick={() => {
                const map = { home: 'home', health: 'health-doctors', family: 'family', schemes: 'schemes', feed: 'feed' };
                setCurrentScreen(map[tab.id]);
              }}
              aria-label={tab.label}
              aria-current={isActive ? 'page' : undefined}
            >
              <span className="nav-icon">{tab.icon}</span>
              <span style={{ fontSize: '11px' }}>{tab.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
