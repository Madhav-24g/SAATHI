import React, { useState, useRef, forwardRef, useImperativeHandle } from "react";

// ─── Default Feed Items ───────────────────────────────────────────────────────
export const DEFAULT_FEED_ITEMS = [
  {
    id: "f1",
    type: "news",
    title: "New Pension Increase Announced for Senior Citizens",
    body: "The central government has announced a 10% hike in the National Pension Scheme payouts starting this April. Beneficiaries will receive the revised amount directly in their bank accounts. No action is required from your side.",
  },
  {
    id: "f2",
    type: "devotional",
    title: "Morning Prayer – Hanuman Chalisa",
    body: "Jai Hanuman gyan gun sagar, Jai Kapis tihun lok ujagar... Begin your day with gratitude and faith. Let today be filled with peace, good health, and blessings for you and your entire family.",
  },
  {
    id: "f3",
    type: "story",
    title: "The Wise Elder and the River",
    body: "Long ago, in a small village by the river, lived an old man named Ramdas. Every morning he would sit by the water and watch the river flow. Young people would rush past, always in a hurry. One day a boy asked, \"Dada, why do you watch the river every day?\" Ramdas smiled and said, \"Because the river never forgets where it came from, and neither should we.\" The boy never forgot those words.",
  },
  {
    id: "f4",
    type: "healthTip",
    title: "Stay Hydrated — Drink 8 Glasses of Water Daily",
    body: "Older adults often feel less thirsty even when their body needs water. Make it a habit to drink a glass of water every 2 hours. Proper hydration keeps your joints healthy, improves digestion, and helps your kidneys function well. Keep a water bottle next to your favourite chair.",
  },
  {
    id: "f5",
    type: "news",
    title: "Free Health Check-up Camps in Your City This Month",
    body: "The state health department is organising free health check-up camps for senior citizens across 50 cities this month. Services include blood pressure check, blood sugar test, eye test, and dental check-up. Carry your Aadhaar card and visit your nearest government hospital.",
  },
  {
    id: "f6",
    type: "devotional",
    title: "Evening Aarti – Jai Jagdish Hare",
    body: "Jai Jagdish Hare, Swami Jai Jagdish Hare... As the sun sets, take a moment to offer gratitude for the blessings of the day. Light a diya, take a deep breath, and let your heart be at peace. Tomorrow is a new day full of possibilities.",
  },
  {
    id: "f7",
    type: "story",
    title: "Amma's Unshakeable Strength",
    body: "Kamala was 72 when she decided to learn how to use a smartphone. Her grandchildren laughed lovingly — \"Amma, this is too hard for you!\" But every evening she practiced, asking questions without shame. Six months later, she was video calling her son in Canada every Sunday. \"Age is just a number,\" she would say, \"and stubbornness is a gift.\"",
  },
  {
    id: "f8",
    type: "healthTip",
    title: "5-Minute Morning Stretches for Joint Pain Relief",
    body: "Gentle stretching in the morning can significantly reduce joint stiffness. Try these: 1) Slowly roll your shoulders backward 10 times. 2) Gently tilt your neck side to side. 3) Rotate your ankles clockwise and counter-clockwise. Always move slowly and stop if you feel pain. Consult your doctor before starting any exercise routine.",
  },
];

// ─── Scam Awareness Card (hardcoded, always at top) ──────────────────────────
const SCAM_CARD = {
  id: "scam-alert",
  type: "scamAlert",
  title: "⚠️ Suspicious Message Alert",
  body: 'We noticed a message asking for your bank OTP. Never share OTPs with anyone, even if they claim to be your bank. Your bank will NEVER call or message asking for your OTP, PIN, or password. If you receive such a call, hang up immediately and call your bank\'s official helpline.',
};

// ─── Card Config ──────────────────────────────────────────────────────────────
const CARD_CONFIG = {
  news: {
    icon: "📰",
    label: "NEWS",
    accent: "#3182ce",
    accentDark: "#2c5282",
    bg: "rgba(49,130,206,0.10)",
    border: "rgba(49,130,206,0.25)",
    labelColor: "#90cdf4",
  },
  devotional: {
    icon: "🕉️",
    label: "DEVOTIONAL",
    accent: "#dd6b20",
    accentDark: "#c05621",
    bg: "rgba(221,107,32,0.10)",
    border: "rgba(221,107,32,0.25)",
    labelColor: "#fbd38d",
  },
  story: {
    icon: "📖",
    label: "STORY",
    accent: "#805ad5",
    accentDark: "#553c9a",
    bg: "rgba(128,90,213,0.10)",
    border: "rgba(128,90,213,0.25)",
    labelColor: "#d6bcfa",
  },
  healthTip: {
    icon: "🌿",
    label: "HEALTH TIP",
    accent: "#38a169",
    accentDark: "#276749",
    bg: "rgba(56,161,105,0.10)",
    border: "rgba(56,161,105,0.25)",
    labelColor: "#9ae6b4",
  },
  scamAlert: {
    icon: "🚨",
    label: "SAFETY ALERT",
    accent: "#e53e3e",
    accentDark: "#c53030",
    bg: "rgba(229,62,62,0.08)",
    border: "rgba(229,62,62,0.5)",
    labelColor: "#fc8181",
  },
};

// ─── Text-to-Speech ───────────────────────────────────────────────────────────
const LANG_CODE = { en: 'en-IN', hi: 'hi-IN', te: 'te-IN' };
function speak(text, onEnd, lang = 'en') {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const utt = new SpeechSynthesisUtterance(text);
  utt.lang  = LANG_CODE[lang] || 'en-IN';
  utt.rate  = 0.85;
  utt.pitch = 1.05;
  if (onEnd) utt.onend = onEnd;
  window.speechSynthesis.speak(utt);
}

// ─── Localised Feed Items ─────────────────────────────────────────────────────
const FEED_ITEMS_HI = [
  { id: 'hf1', type: 'devotional', title: 'सुबह की प्रार्थना — हनुमान चालीसा', body: 'जय हनुमान ज्ञान गुण सागर। जय कपीस तिहुँ लोक उजागर। राम दूत अतुलित बल धामा। अंजनि-पुत्र पवनसुत नामा। श्री राम चंद्र कृपालु भजु मन। आपका दिन मंगलमय हो।' },
  { id: 'hf2', type: 'healthTip', title: 'रोज़ाना 8 गिलास पानी पिएं', body: 'बुज़ुर्ग अक्सर प्यास कम महसूस करते हैं। हर 2 घंटे में एक गिलास पानी पिएं। पानी पीने से जोड़ों में दर्द कम होता है और पाचन ठीक रहता है।' },
  { id: 'hf3', type: 'news', title: 'वरिष्ठ नागरिकों के लिए पेंशन में 10% वृद्धि', body: 'केंद्र सरकार ने इस वर्ष अप्रैल से राष्ट्रीय पेंशन योजना में 10 प्रतिशत की बढ़ोतरी की घोषणा की है। राशि सीधे बैंक खाते में आएगी। आपकी ओर से कोई कार्रवाई आवश्यक नहीं है।' },
  { id: 'hf4', type: 'story', title: 'दादी की हिम्मत', body: 'कमला जी 72 साल में स्मार्टफोन सीखने बैठ गईं। पोते हँसे — दादी यह आपके लिए मुश्किल है! लेकिन वे हार नहीं मानीं। छह महीने बाद वे हर रविवार कनाडा में बेटे से वीडियो कॉल करने लगीं।' },
  { id: 'hf5', type: 'devotional', title: 'शाम की आरती — जय जगदीश हरे', body: 'जय जगदीश हरे, स्वामी जय जगदीश हरे। भक्त जनों के संकट, क्षण में दूर करे। संध्या के समय दीप जलाएं, मन को शांत रखें।' },
];

const FEED_ITEMS_TE = [
  { id: 'tf1', type: 'devotional', title: 'ఉదయ ప్రార్థన — వేంకటేశ్వర అష్టకం', body: 'శ్రీ వేంకటేశ్వర స్వామికి నమస్కారం. కౌసల్యా సుప్రజా రామ పూర్వా సంధ్యా ప్రవర్తతే. ఉత్తిష్ఠ నరశార్దూల కర్తవ్యం దైవమాహ్నికమ్. మీ రోజు శుభంగా ఆరోగ్యంగా ఉండాలని ప్రార్థిస్తున్నాం.' },
  { id: 'tf2', type: 'healthTip', title: 'రోజూ 8 గ్లాసుల నీరు తాగండి', body: 'వృద్ధులకు దాహం తక్కువగా అనిపిస్తుంది. ప్రతి 2 గంటలకు ఒక గ్లాసు నీళ్ళు తాగండి. నీళ్ళు తాగడం వల్ల కీళ్ళ నొప్పులు తగ్గుతాయి మరియు జీర్ణక్రియ మెరుగవుతుంది.' },
  { id: 'tf3', type: 'news', title: 'వృద్ధులకు పెన్షన్ 10 శాతం పెరిగింది', body: 'కేంద్ర ప్రభుత్వం ఈ ఏప్రిల్ నుండి జాతీయ పెన్షన్ పథకంలో పది శాతం పెంపు ప్రకటించింది. మొత్తం నేరుగా బ్యాంకు ఖాతాకు వస్తుంది.' },
  { id: 'tf4', type: 'story', title: 'నానమ్మ ధైర్యం', body: 'కమల 72 ఏళ్ళకు స్మార్ట్ ఫోన్ నేర్చుకోవడం మొదలుపెట్టింది. మనవళ్ళు నవ్వారు. కానీ ఆరు నెలల్లో ప్రతి ఆదివారం కెనడాలో ఉన్న కొడుకుతో వీడియో కాల్ చేస్తోంది.' },
  { id: 'tf5', type: 'devotional', title: 'సాయంత్రపు ఆరతి — సుప్రభాతం', body: 'శ్రీరాముని స్మరిస్తూ ఈ సాయంత్రం శాంతిగా గడపండి. భగవంతుని దయతో మీకు ఆరోగ్యం సుఖం సంతోషం కలగాలని కోరుకుంటున్నాం.' },
];

// ─── FeedCard ─────────────────────────────────────────────────────────────────

function FeedCard({ item }) {
  const [expanded, setExpanded] = useState(item.type === "scamAlert");
  const [playing, setPlaying]   = useState(false);

  const cfg = CARD_CONFIG[item.type] || CARD_CONFIG.news;
  const canPlay = item.type === "story" || item.type === "devotional";
  const isScam  = item.type === "scamAlert";

  const handlePlay = (e) => {
    e.stopPropagation();
    if (playing) {
      window.speechSynthesis && window.speechSynthesis.cancel();
      setPlaying(false);
      return;
    }
    setPlaying(true);
    setExpanded(true);
    speak(`${item.title}. ${item.body}`, () => setPlaying(false));
  };

  return (
    <div
      style={{
        ...styles.card,
        background: cfg.bg,
        border: `2px solid ${cfg.border}`,
        ...(isScam ? styles.scamCard : {}),
      }}
      onClick={() => !isScam && setExpanded((e) => !e)}
      role="article"
      aria-expanded={expanded}
    >
      {/* Animated left stripe */}
      <div style={{ ...styles.cardStripe, background: cfg.accent }} />

      <div style={styles.cardContent}>
        {/* Header row */}
        <div style={styles.cardHeader}>
          <div style={styles.cardMeta}>
            <span style={styles.cardIcon}>{cfg.icon}</span>
            <span style={{ ...styles.cardLabel, color: cfg.labelColor }}>
              {cfg.label}
            </span>
            {isScam && (
              <span style={styles.urgentBadge}>URGENT</span>
            )}
          </div>
          {!isScam && (
            <span style={styles.expandToggle}>{expanded ? "▲" : "▼"}</span>
          )}
        </div>

        {/* Title */}
        <h3
          style={{
            ...styles.cardTitle,
            color: isScam ? "#fc8181" : "#f0f4ff",
          }}
        >
          {item.title}
        </h3>

        {/* Body (expandable) */}
        {expanded && (
          <p style={styles.cardBody}>{item.body}</p>
        )}

        {/* Scam extra note */}
        {isScam && (
          <div style={styles.scamNote}>
            🔒 Your safety is our priority. When in doubt, don't share.
          </div>
        )}

        {/* Play button for story / devotional */}
        {canPlay && (
          <button
            onClick={handlePlay}
            style={{
              ...styles.playBtn,
              background: playing
                ? `linear-gradient(135deg,#e53e3e,#c53030)`
                : `linear-gradient(135deg,${cfg.accent},${cfg.accentDark})`,
              marginTop: expanded ? 16 : 12,
            }}
            aria-label={playing ? "Stop audio" : "Play aloud"}
          >
            {playing ? "⏹ Stop" : "▶ Play Aloud"}
          </button>
        )}

        {/* Tap-to-read hint */}
        {!isScam && !expanded && (
          <p style={styles.tapHint}>Tap to read more</p>
        )}
      </div>
    </div>
  );
}

// ─── FeedScreen ───────────────────────────────────────────────────────────────
const FeedScreen = forwardRef(function FeedScreen({ feedItems, lang = 'en' }, ref) {
  const [filter, setFilter] = useState("all");
  const firstDevotionalRef = useRef(null);

  // Choose feed content based on language
  const baseFeed = lang === 'hi' ? FEED_ITEMS_HI : lang === 'te' ? FEED_ITEMS_TE : (feedItems || DEFAULT_FEED_ITEMS);
  const allItems = [SCAM_CARD, ...baseFeed];

  const filtered =
    filter === "all"
      ? allItems
      : allItems.filter((i) => i.type === filter || i.type === "scamAlert");

  // Expose playFirstDevotional to parent via ref
  useImperativeHandle(ref, () => ({
    playFirstDevotional() {
      const dev = baseFeed.find(i => i.type === 'devotional');
      if (dev) speak(`${dev.title}. ${dev.body}`, null, lang);
    }
  }));

  // Translated filter labels
  const FILTER_LABELS = {
    en: { all: 'All', news: 'News', devotional: 'Prayer', story: 'Stories', healthTip: 'Health' },
    hi: { all: 'सभी', news: 'समाचार', devotional: 'भजन', story: 'कहानियां', healthTip: 'स्वास्थ्य' },
    te: { all: 'అన్నీ', news: 'వార్తలు', devotional: 'భక్తి', story: 'కథలు', healthTip: 'ఆరోగ్యం' },
  };
  const FL = FILTER_LABELS[lang] || FILTER_LABELS.en;

  const HEADER_LABEL = { en: 'Daily Feed', hi: 'दैनिक फ़ीड', te: 'రోజువారీ ఫీడ్' };
  const HEADER_SUB   = { en: 'Your curated content for today', hi: 'आज का आपका संकलित सामग्री', te: 'ఈరోజు మీ కోసం సేకరించిన విషయాలు' };

  const filters = [
    { key: "all",        label: FL.all,        icon: "🌟" },
    { key: "news",       label: FL.news,       icon: "📰" },
    { key: "devotional", label: FL.devotional, icon: "🕉️" },
    { key: "story",      label: FL.story,      icon: "📖" },
    { key: "healthTip",  label: FL.healthTip,  icon: "🌿" },
  ];

  return (
    <div style={styles.screen}>
      {/* Header */}
      <div style={styles.feedHeader}>
        <h1 style={styles.feedTitle}>📱 {HEADER_LABEL[lang] || HEADER_LABEL.en}</h1>
        <p style={styles.feedSubtitle}>{HEADER_SUB[lang] || HEADER_SUB.en}</p>
      </div>

      {/* Filter tabs */}
      <div style={styles.filterRow}>
        {filters.map((f) => (
          <button
            key={f.key}
            style={{
              ...styles.filterBtn,
              ...(filter === f.key ? styles.filterBtnActive : {}),
            }}
            onClick={() => setFilter(f.key)}
            aria-pressed={filter === f.key}
          >
            {f.icon} {f.label}
          </button>
        ))}
      </div>

      {/* Cards */}
      <div style={styles.cardList}>
        {filtered.map((item) => (
          <FeedCard key={item.id} item={item} lang={lang} />
        ))}
      </div>

      {/* Bottom spacer */}
      <div style={{ height: 24 }} />
    </div>
  );
});

export default FeedScreen;


// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = {
  screen: {
    minHeight: "100%",
    background: "linear-gradient(160deg,#0f1b2d 0%,#162032 60%,#0a1628 100%)",
    padding: "20px 16px",
    boxSizing: "border-box",
  },

  // Header
  feedHeader: {
    marginBottom: 20,
    paddingTop: 4,
  },
  feedTitle: {
    color: "#f0f4ff",
    fontSize: 28,
    fontWeight: 800,
    margin: "0 0 4px",
    letterSpacing: "-0.5px",
  },
  feedSubtitle: {
    color: "#718096",
    fontSize: 16,
    margin: 0,
    fontWeight: 500,
  },

  // Filters
  filterRow: {
    display: "flex",
    gap: 8,
    overflowX: "auto",
    paddingBottom: 8,
    marginBottom: 20,
    scrollbarWidth: "none",
    msOverflowStyle: "none",
  },
  filterBtn: {
    background: "rgba(255,255,255,0.07)",
    border: "1.5px solid rgba(255,255,255,0.12)",
    borderRadius: 20,
    color: "#a0aec0",
    fontSize: 14,
    fontWeight: 700,
    padding: "10px 16px",
    cursor: "pointer",
    whiteSpace: "nowrap",
    transition: "all 0.2s ease",
    flexShrink: 0,
  },
  filterBtnActive: {
    background: "rgba(246,173,85,0.18)",
    border: "1.5px solid #f6ad55",
    color: "#f6ad55",
  },

  // Card list
  cardList: {
    display: "flex",
    flexDirection: "column",
    gap: 14,
  },

  // Individual card
  card: {
    borderRadius: 18,
    overflow: "hidden",
    cursor: "pointer",
    display: "flex",
    flexDirection: "row",
    position: "relative",
    transition: "transform 0.15s ease, box-shadow 0.15s ease",
    backdropFilter: "blur(8px)",
  },
  scamCard: {
    animation: "none",
    cursor: "default",
    boxShadow: "0 0 0 1px rgba(229,62,62,0.4), 0 4px 24px rgba(229,62,62,0.15)",
  },
  cardStripe: {
    width: 5,
    flexShrink: 0,
    borderRadius: "18px 0 0 18px",
  },
  cardContent: {
    flex: 1,
    padding: "16px 16px 16px 14px",
  },
  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  cardMeta: {
    display: "flex",
    alignItems: "center",
    gap: 6,
  },
  cardIcon: {
    fontSize: 18,
    lineHeight: 1,
  },
  cardLabel: {
    fontSize: 12,
    fontWeight: 800,
    letterSpacing: 0.8,
    textTransform: "uppercase",
  },
  urgentBadge: {
    background: "#e53e3e",
    color: "#fff",
    fontSize: 11,
    fontWeight: 800,
    letterSpacing: 0.8,
    padding: "2px 8px",
    borderRadius: 8,
    marginLeft: 4,
    animation: "pulse 1.5s infinite",
  },
  expandToggle: {
    color: "#4a5568",
    fontSize: 14,
    fontWeight: 600,
  },
  cardTitle: {
    fontSize: 19,
    fontWeight: 800,
    margin: "0 0 4px",
    lineHeight: 1.3,
  },
  cardBody: {
    color: "#cbd5e0",
    fontSize: 17,
    lineHeight: 1.7,
    margin: "10px 0 0",
  },
  scamNote: {
    background: "rgba(229,62,62,0.12)",
    border: "1px solid rgba(229,62,62,0.3)",
    borderRadius: 10,
    color: "#fc8181",
    fontSize: 15,
    fontWeight: 600,
    padding: "10px 14px",
    marginTop: 14,
    lineHeight: 1.4,
  },
  playBtn: {
    border: "none",
    borderRadius: 12,
    color: "#fff",
    fontSize: 16,
    fontWeight: 700,
    padding: "12px 20px",
    cursor: "pointer",
    width: "100%",
    letterSpacing: 0.3,
    transition: "opacity 0.2s ease",
  },
  tapHint: {
    color: "#4a5568",
    fontSize: 13,
    margin: "8px 0 0",
    fontStyle: "italic",
    fontWeight: 500,
  },
};
