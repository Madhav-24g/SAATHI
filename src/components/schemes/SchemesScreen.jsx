import React, { useState, useRef } from "react";

// ─── Eligibility Steps ────────────────────────────────────────────────────────
const STEPS = [
  {
    id: "age",
    question: "What is your age?",
    emoji: "🎂",
    options: [
      { label: "60 – 65 years", value: 62 },
      { label: "65 – 75 years", value: 70 },
      { label: "75+ years",     value: 80 },
    ],
  },
  {
    id: "income",
    question: "What is your monthly income?",
    emoji: "💰",
    options: [
      { label: "Below ₹10,000",        value: 5000 },
      { label: "₹10,000 – ₹25,000",   value: 17000 },
      { label: "Above ₹25,000",        value: 35000 },
    ],
  },
  {
    id: "state",
    question: "Which state do you live in?",
    emoji: "🗺️",
    isDropdown: true,
    options: [
      { label: "Maharashtra",     value: "Maharashtra" },
      { label: "Tamil Nadu",      value: "Tamil Nadu" },
      { label: "Uttar Pradesh",   value: "Uttar Pradesh" },
      { label: "Karnataka",       value: "Karnataka" },
      { label: "West Bengal",     value: "West Bengal" },
      { label: "Rajasthan",       value: "Rajasthan" },
    ],
  },
];

// ─── Default Schemes Data ─────────────────────────────────────────────────────
const DEFAULT_SCHEMES = [
  {
    id: "s1",
    name: "Indira Gandhi National Old Age Pension",
    eligibility: { minAge: 60, maxIncome: 10000, state: "ALL" },
    description:
      "Monthly pension of ₹200–₹500 for senior citizens from low-income families. Money is sent directly to your bank account every month.",
  },
  {
    id: "s2",
    name: "Varishtha Pension Bima Yojana",
    eligibility: { minAge: 60, maxIncome: 25000, state: "ALL" },
    description:
      "A savings plan by LIC that gives you guaranteed monthly income of ₹1,000–₹9,250 when you invest a one-time amount.",
  },
  {
    id: "s3",
    name: "Maharashtra Shravan Bal Seva Rajya Yojana",
    eligibility: { minAge: 65, maxIncome: 25000, state: "Maharashtra" },
    description:
      "Maharashtra government gives ₹600 per month to elderly citizens above 65 who have low income and no family support.",
  },
  {
    id: "s4",
    name: "Tamil Nadu Chief Minister's Uzhavar Pension",
    eligibility: { minAge: 60, maxIncome: 10000, state: "Tamil Nadu" },
    description:
      "Tamil Nadu gives a monthly pension of ₹1,000 to senior farmers and agricultural workers who are above 60.",
  },
  {
    id: "s5",
    name: "UP Vridha Pension Yojana",
    eligibility: { minAge: 60, maxIncome: 10000, state: "Uttar Pradesh" },
    description:
      "Uttar Pradesh provides ₹500 per month directly to your bank account if you are above 60 and have a low income.",
  },
  {
    id: "s6",
    name: "Karnataka Sandhya Suraksha Yojana",
    eligibility: { minAge: 65, maxIncome: 17000, state: "Karnataka" },
    description:
      "Karnataka's pension plan for senior citizens — gives ₹400 every month to those above 65 with limited income.",
  },
  {
    id: "s7",
    name: "West Bengal Old Age Pension Scheme",
    eligibility: { minAge: 60, maxIncome: 10000, state: "West Bengal" },
    description:
      "West Bengal provides monthly support of ₹750 to senior citizens above 60 who belong to economically weaker sections.",
  },
  {
    id: "s8",
    name: "Rajasthan Vridhavastha Samman Pension Yojana",
    eligibility: { minAge: 55, maxIncome: 25000, state: "Rajasthan" },
    description:
      "Rajasthan gives ₹750–₹1,000 monthly pension for women above 55 and men above 58 from low-income households.",
  },
  {
    id: "s9",
    name: "Senior Citizen Health Insurance Scheme (PMJAY)",
    eligibility: { minAge: 60, maxIncome: 25000, state: "ALL" },
    description:
      "Free health coverage up to ₹5 lakhs per year for hospital treatment. Works at government and many private hospitals nationwide.",
  },
];

// ─── Filter Logic ─────────────────────────────────────────────────────────────
function filterSchemes(schemes, answers) {
  const { age, income, state } = answers;
  return schemes.filter((s) => {
    const { minAge, maxIncome, state: sState } = s.eligibility;
    const ageOk    = age >= minAge;
    const incomeOk = income <= maxIncome;
    const stateOk  = sState === "ALL" || sState === state;
    return ageOk && incomeOk && stateOk;
  });
}

// ─── Text-to-Speech ───────────────────────────────────────────────────────────
function speak(text, onEnd) {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const utt = new SpeechSynthesisUtterance(text);
  utt.lang  = "en-IN";
  utt.rate  = 0.88;
  utt.pitch = 1;
  if (onEnd) utt.onend = onEnd;
  window.speechSynthesis.speak(utt);
}

// ─── SchemeCard ───────────────────────────────────────────────────────────────
function SchemeCard({ scheme }) {
  const [speaking, setSpeaking] = useState(false);

  const handleReadAloud = () => {
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    setSpeaking(true);
    speak(`${scheme.name}. ${scheme.description}`, () => setSpeaking(false));
  };

  return (
    <div style={styles.schemeCard}>
      <div style={styles.schemeBadge}>🏛️ Government Scheme</div>
      <h2 style={styles.schemeName}>{scheme.name}</h2>
      <p style={styles.schemeDesc}>{scheme.description}</p>
      <button
        onClick={handleReadAloud}
        style={{
          ...styles.readAloudBtn,
          background: speaking
            ? "linear-gradient(135deg,#e53e3e,#c53030)"
            : "linear-gradient(135deg,#2b6cb0,#1a4a8a)",
        }}
        aria-label={speaking ? "Stop reading" : "Read description aloud"}
      >
        {speaking ? "⏹ Stop Reading" : "🔊 Read Aloud"}
      </button>
    </div>
  );
}

// ─── QuestionStep ─────────────────────────────────────────────────────────────
function QuestionStep({ step, onAnswer }) {
  const [selected, setSelected] = useState(null);

  const handleSelect = (value) => {
    setSelected(value);
    setTimeout(() => onAnswer(step.id, value), 300);
  };

  if (step.isDropdown) {
    return (
      <div style={styles.stepContainer}>
        <div style={styles.stepEmoji}>{step.emoji}</div>
        <h2 style={styles.stepQuestion}>{step.question}</h2>
        <select
          style={styles.dropdown}
          defaultValue=""
          onChange={(e) => handleSelect(e.target.value)}
          aria-label={step.question}
        >
          <option value="" disabled>
            — Select your state —
          </option>
          {step.options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    );
  }

  return (
    <div style={styles.stepContainer}>
      <div style={styles.stepEmoji}>{step.emoji}</div>
      <h2 style={styles.stepQuestion}>{step.question}</h2>
      <div style={styles.optionsGrid}>
        {step.options.map((opt) => (
          <button
            key={opt.value}
            style={{
              ...styles.optionBtn,
              ...(selected === opt.value ? styles.optionBtnSelected : {}),
            }}
            onClick={() => handleSelect(opt.value)}
            aria-pressed={selected === opt.value}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── Progress Bar ─────────────────────────────────────────────────────────────
function ProgressBar({ current, total }) {
  return (
    <div style={styles.progressWrap}>
      <div style={{ ...styles.progressFill, width: `${(current / total) * 100}%` }} />
      <span style={styles.progressLabel}>
        Question {current} of {total}
      </span>
    </div>
  );
}

// ─── SchemesScreen ────────────────────────────────────────────────────────────
export default function SchemesScreen({ schemes = DEFAULT_SCHEMES }) {
  const [step, setStep]       = useState(0); // 0 = welcome, 1-3 = questions, 4 = results
  const [answers, setAnswers] = useState({});

  const handleAnswer = (id, value) => {
    const newAnswers = { ...answers, [id]: value };
    setAnswers(newAnswers);
    setStep((s) => s + 1);
  };

  const handleRestart = () => {
    setStep(0);
    setAnswers({});
    window.speechSynthesis && window.speechSynthesis.cancel();
  };

  // Welcome screen
  if (step === 0) {
    return (
      <div style={styles.screen}>
        <div style={styles.welcomeCard}>
          <div style={{ fontSize: 64, marginBottom: 16 }}>🇮🇳</div>
          <h1 style={styles.welcomeTitle}>Government Schemes</h1>
          <p style={styles.welcomeSubtitle}>
            Find schemes you are eligible for — just answer 3 simple questions
          </p>
          <div style={styles.welcomeFeatures}>
            <span style={styles.featurePill}>✅ 100% Free</span>
            <span style={styles.featurePill}>✅ No paperwork</span>
            <span style={styles.featurePill}>✅ Read aloud</span>
          </div>
          <button style={styles.startBtn} onClick={() => setStep(1)}>
            Let's Begin →
          </button>
        </div>
      </div>
    );
  }

  // Questions
  if (step >= 1 && step <= STEPS.length) {
    return (
      <div style={styles.screen}>
        <ProgressBar current={step} total={STEPS.length} />
        <QuestionStep step={STEPS[step - 1]} onAnswer={handleAnswer} />
      </div>
    );
  }

  // Results
  const matched = filterSchemes(schemes, answers).slice(0, 3);
  return (
    <div style={styles.screen}>
      <div style={styles.resultsHeader}>
        <h1 style={styles.resultsTitle}>
          {matched.length > 0
            ? `🎉 ${matched.length} Scheme${matched.length > 1 ? "s" : ""} Found!`
            : "😔 No Schemes Found"}
        </h1>
        <p style={styles.resultsSubtitle}>
          {matched.length > 0
            ? "Based on your answers, you may be eligible for:"
            : "Try changing your answers — more schemes may be available."}
        </p>
      </div>

      <div style={styles.schemesList}>
        {matched.map((s) => (
          <SchemeCard key={s.id} scheme={s} />
        ))}
      </div>

      <button style={styles.restartBtn} onClick={handleRestart}>
        🔄 Start Over
      </button>
    </div>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = {
  screen: {
    minHeight: "100%",
    background: "linear-gradient(160deg,#0f1b2d 0%,#162032 60%,#0a1628 100%)",
    padding: "20px 16px 32px",
    boxSizing: "border-box",
  },

  // Welcome
  welcomeCard: {
    background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.12)",
    borderRadius: 24,
    padding: "32px 24px",
    textAlign: "center",
    backdropFilter: "blur(10px)",
    marginTop: 20,
  },
  welcomeTitle: {
    color: "#f0f4ff",
    fontSize: 30,
    fontWeight: 800,
    margin: "0 0 12px",
    letterSpacing: "-0.5px",
  },
  welcomeSubtitle: {
    color: "#a0aec0",
    fontSize: 18,
    lineHeight: 1.6,
    margin: "0 0 24px",
  },
  welcomeFeatures: {
    display: "flex",
    flexWrap: "wrap",
    gap: 8,
    justifyContent: "center",
    marginBottom: 28,
  },
  featurePill: {
    background: "rgba(66,153,225,0.15)",
    border: "1px solid rgba(66,153,225,0.3)",
    color: "#90cdf4",
    borderRadius: 20,
    padding: "6px 14px",
    fontSize: 15,
    fontWeight: 600,
  },
  startBtn: {
    background: "linear-gradient(135deg,#f6ad55,#ed8936)",
    color: "#1a202c",
    border: "none",
    borderRadius: 16,
    padding: "18px 40px",
    fontSize: 20,
    fontWeight: 800,
    cursor: "pointer",
    width: "100%",
    letterSpacing: 0.5,
    boxShadow: "0 4px 20px rgba(246,173,85,0.35)",
    transition: "transform 0.15s ease",
  },

  // Progress
  progressWrap: {
    position: "relative",
    background: "rgba(255,255,255,0.08)",
    borderRadius: 12,
    height: 10,
    marginBottom: 32,
    overflow: "hidden",
  },
  progressFill: {
    position: "absolute",
    top: 0, left: 0, bottom: 0,
    background: "linear-gradient(90deg,#f6ad55,#ed8936)",
    borderRadius: 12,
    transition: "width 0.4s ease",
  },
  progressLabel: {
    position: "absolute",
    right: 0,
    top: 14,
    color: "#718096",
    fontSize: 13,
    fontWeight: 600,
  },

  // Question step
  stepContainer: {
    textAlign: "center",
    paddingTop: 20,
  },
  stepEmoji: {
    fontSize: 60,
    marginBottom: 12,
    lineHeight: 1,
  },
  stepQuestion: {
    color: "#f0f4ff",
    fontSize: 26,
    fontWeight: 700,
    margin: "0 0 32px",
    lineHeight: 1.3,
  },
  optionsGrid: {
    display: "flex",
    flexDirection: "column",
    gap: 14,
  },
  optionBtn: {
    background: "rgba(255,255,255,0.07)",
    border: "2px solid rgba(255,255,255,0.15)",
    borderRadius: 16,
    color: "#e2e8f0",
    fontSize: 20,
    fontWeight: 700,
    padding: "20px 24px",
    cursor: "pointer",
    transition: "all 0.2s ease",
    textAlign: "left",
    letterSpacing: 0.2,
  },
  optionBtnSelected: {
    background: "rgba(246,173,85,0.2)",
    border: "2px solid #f6ad55",
    color: "#f6ad55",
  },
  dropdown: {
    width: "100%",
    background: "rgba(255,255,255,0.07)",
    border: "2px solid rgba(255,255,255,0.2)",
    borderRadius: 16,
    color: "#e2e8f0",
    fontSize: 20,
    fontWeight: 600,
    padding: "18px 20px",
    cursor: "pointer",
    appearance: "none",
    outline: "none",
  },

  // Results
  resultsHeader: {
    textAlign: "center",
    marginBottom: 24,
    paddingTop: 8,
  },
  resultsTitle: {
    color: "#f0f4ff",
    fontSize: 28,
    fontWeight: 800,
    margin: "0 0 8px",
  },
  resultsSubtitle: {
    color: "#a0aec0",
    fontSize: 17,
    lineHeight: 1.5,
    margin: 0,
  },
  schemesList: {
    display: "flex",
    flexDirection: "column",
    gap: 16,
    marginBottom: 20,
  },

  // Scheme card
  schemeCard: {
    background: "rgba(255,255,255,0.07)",
    border: "1px solid rgba(255,255,255,0.12)",
    borderRadius: 20,
    padding: "22px 20px",
    backdropFilter: "blur(8px)",
  },
  schemeBadge: {
    background: "rgba(66,153,225,0.18)",
    border: "1px solid rgba(66,153,225,0.3)",
    color: "#90cdf4",
    borderRadius: 10,
    padding: "4px 12px",
    fontSize: 13,
    fontWeight: 700,
    display: "inline-block",
    marginBottom: 12,
    letterSpacing: 0.3,
  },
  schemeName: {
    color: "#f0f4ff",
    fontSize: 20,
    fontWeight: 800,
    margin: "0 0 10px",
    lineHeight: 1.3,
  },
  schemeDesc: {
    color: "#cbd5e0",
    fontSize: 17,
    lineHeight: 1.65,
    margin: "0 0 16px",
  },
  readAloudBtn: {
    border: "none",
    borderRadius: 12,
    color: "#fff",
    fontSize: 17,
    fontWeight: 700,
    padding: "14px 22px",
    cursor: "pointer",
    width: "100%",
    letterSpacing: 0.3,
    transition: "opacity 0.2s ease",
  },

  // Restart
  restartBtn: {
    background: "rgba(255,255,255,0.08)",
    border: "2px solid rgba(255,255,255,0.2)",
    borderRadius: 14,
    color: "#a0aec0",
    fontSize: 17,
    fontWeight: 700,
    padding: "16px",
    cursor: "pointer",
    width: "100%",
    marginTop: 8,
  },
};
