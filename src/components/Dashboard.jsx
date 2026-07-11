import React from 'react';
import './Dashboard.css';

// ── Translations ──────────────────────────────────────────────────────────────
const T = {
  en: {
    greeting: ['Good morning', 'Good afternoon', 'Good evening'],
    greetingEmoji: ['🌅', '☀️', '🌆'],
    name: 'Namaste, Grandparent',
    checkInNow: 'Checked in just now — All Good',
    checkInMin: (m) => `Checked in ${m}m ago — All Good`,
    checkInToday: 'Checked in today — All Good',
    noCheckIn: 'No check-in recorded yet. Tap to check in.',
    family: 'Family Connect', familyDesc: (c) => `${c} loved ones close by`,
    doctor: 'Book Doctor', doctorDesc: 'Consult specialists & book slots',
    medicines: 'Daily Medicines', medicinesDesc: 'Take your doses on time',
    schemes: 'Govt Schemes', schemesDesc: 'Find eligible government benefits',
    feed: 'Daily Feed', feedDesc: 'News, devotionals & health tips',
    sos: '⚠️ Emergency SOS',
  },
  hi: {
    greeting: ['शुभ प्रभात', 'नमस्ते', 'शुभ संध्या'],
    greetingEmoji: ['🌅', '☀️', '🌆'],
    name: 'नमस्ते, दादाजी / दादीजी',
    checkInNow: 'अभी चेक-इन — सब ठीक है',
    checkInMin: (m) => `${m} मिनट पहले चेक-इन — सब ठीक है`,
    checkInToday: 'आज चेक-इन हो गया',
    noCheckIn: 'कोई चेक-इन नहीं। यहाँ दबाएँ।',
    family: 'परिवार', familyDesc: (c) => `${c} प्रियजन पास हैं`,
    doctor: 'डॉक्टर बुकिंग', doctorDesc: 'विशेषज्ञ से परामर्श करें',
    medicines: 'दैनिक दवाइयां', medicinesDesc: 'समय पर दवाई लें',
    schemes: 'सरकारी योजनाएं', schemesDesc: 'पात्र योजनाएं खोजें',
    feed: 'दैनिक फ़ीड', feedDesc: 'समाचार, भजन और स्वास्थ्य सुझाव',
    sos: '⚠️ आपातकाल SOS',
  },
  te: {
    greeting: ['శుభోదయం', 'నమస్కారం', 'శుభ సాయంత్రం'],
    greetingEmoji: ['🌅', '☀️', '🌆'],
    name: 'నమస్కారం, తాత / నానమ్మ',
    checkInNow: 'ఇప్పుడే చెక్-ఇన్ — అంతా బాగుంది',
    checkInMin: (m) => `${m} నిమిషాల క్రితం చెక్-ఇన్ — అంతా బాగుంది`,
    checkInToday: 'నేడు చెక్-ఇన్ అయింది',
    noCheckIn: 'చెక్-ఇన్ జరగలేదు. ఇక్కడ నొక్కండి.',
    family: 'కుటుంబం', familyDesc: (c) => `${c} మంది ప్రియమైనవారు`,
    doctor: 'డాక్టర్ బుకింగ్', doctorDesc: 'వైద్యుని సంప్రదించండి',
    medicines: 'రోజువారీ మందులు', medicinesDesc: 'సమయానికి మందులు వేసుకోండి',
    schemes: 'ప్రభుత్వ పథకాలు', schemesDesc: 'అర్హమైన పథకాలు కనుగొనండి',
    feed: 'రోజువారీ ఫీడ్', feedDesc: 'వార్తలు, భక్తి పాటలు & చిట్కాలు',
    sos: '⚠️ అత్యవసర SOS',
  },
};

export default function Dashboard({ onNavigate, getLastCheckIn, contactsCount = 4, onTriggerSos, lang = 'en' }) {
  const L = T[lang] || T.en;

  // Greeting
  const hour = new Date().getHours();
  const greetIdx = hour < 12 ? 0 : hour < 17 ? 1 : 2;
  const greeting = L.greeting[greetIdx];
  const greetingEmoji = L.greetingEmoji[greetIdx];

  // Wellbeing status
  const lastCheck = getLastCheckIn ? getLastCheckIn() : null;
  const minutesAgo = lastCheck ? Math.floor((Date.now() - lastCheck) / 60000) : null;
  let checkInStatus, statusColor;
  if (!lastCheck) {
    checkInStatus = L.noCheckIn; statusColor = 'warning';
  } else if (minutesAgo < 1) {
    checkInStatus = L.checkInNow; statusColor = 'success';
  } else if (minutesAgo < 60) {
    checkInStatus = L.checkInMin(minutesAgo); statusColor = 'success';
  } else {
    checkInStatus = L.checkInToday; statusColor = 'success';
  }

  const cards = [
    { key: 'family',   icon: '👨‍👩‍👧‍👦', title: L.family,    desc: L.familyDesc(contactsCount), screen: 'family',          cls: 'menu-card--family' },
    { key: 'doctor',   icon: '🏥',        title: L.doctor,    desc: L.doctorDesc,                screen: 'health-doctors',   cls: 'menu-card--health' },
    { key: 'medicines',icon: '💊',        title: L.medicines, desc: L.medicinesDesc,             screen: 'health-medicines', cls: 'menu-card--medicines' },
    { key: 'schemes',  icon: '🏛️',       title: L.schemes,   desc: L.schemesDesc,               screen: 'schemes',          cls: 'menu-card--schemes' },
    { key: 'feed',     icon: '📰',        title: L.feed,      desc: L.feedDesc,                  screen: 'feed',             cls: 'menu-card--feed' },
  ];

  return (
    <div className="dashboard-container">
      {/* ── Header ── */}
      <header className="dashboard-header">
        <div className="user-profile">
          <div className="user-avatar-placeholder">👵</div>
          <div>
            <p className="welcome-text">{greeting} {greetingEmoji}</p>
            <h1 className="user-name">{L.name}</h1>
          </div>
        </div>
      </header>

      {/* ── Wellbeing Status ── */}
      <div
        className={`status-widget status-widget--${statusColor}`}
        style={{ cursor: 'pointer' }}
        onClick={() => onNavigate('family')}
        role="button"
        tabIndex={0}
        aria-label="Go to family for wellbeing check-in"
      >
        <div className="status-indicator-dot"></div>
        <p className="status-text">{checkInStatus}</p>
      </div>

      {/* ── Menu Cards ── */}
      <div className="menu-grid">
        {cards.map(card => (
          <button
            key={card.key}
            className={`menu-card ${card.cls}`}
            onClick={() => onNavigate(card.screen)}
            aria-label={card.title}
          >
            <div className="card-icon">{card.icon}</div>
            <div className="card-info">
              <h2 className="card-title">{card.title}</h2>
              <p className="card-description">{card.desc}</p>
            </div>
            <div className="card-action-arrow">→</div>
          </button>
        ))}
      </div>

      {/* ── Emergency SOS ── */}
      <div className="sos-container">
        <button
          className="sos-button"
          onClick={() => { if (onTriggerSos) onTriggerSos(); else onNavigate('health-emergency'); }}
          aria-label="Emergency SOS"
        >
          <div className="sos-pulse"></div>
          <span className="sos-text">{L.sos}</span>
        </button>
      </div>
    </div>
  );
}
