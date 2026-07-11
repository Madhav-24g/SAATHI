import React, { useState, useEffect, useRef } from 'react';

// ─── Translation strings for voice feedback ───────────────────────────────
const VOICE_TEXT = {
  en: {
    listening: 'Listening...',
    notCaught: 'Sorry, I did not catch that. Please try again.',
    noSupport: 'Voice not supported on this browser. Please use Chrome.',
    sosMsg: 'Activating emergency SOS! Alerting your family now.',
    doctorMsg: 'Opening doctor booking list.',
    medicineMsg: 'Showing your daily medicine reminders.',
    schemesMsg: 'Opening government schemes tracker.',
    feedMsg: 'Opening your daily feed.',
    familyMsg: 'Opening family contact screen.',
    homeMsg: 'Going to home dashboard.',
    songMsg: 'Playing devotional prayer for you.',
    bookMsg: 'Booking appointment. Please hold.',
    bookDoneMsg: (name) => `Appointment booked with ${name}. Your family has been informed.`,
    callMsg: (name) => `Calling ${name} now.`,
    fallback: (cmd) => `I heard: "${cmd}". Try saying: help, call Priya, show medicines, or play prayer.`,
    title: 'SAATHI Voice Assistant',
    sayLabel: 'You can say:',
    tips: ['"Help!" / "SOS"', '"Call Priya"', '"Show medicines"', '"Book doctor"', '"Show schemes"', '"Go home"', '"Play prayer"'],
    close: 'Close',
    langLabel: 'Language'
  },
  hi: {
    listening: 'सुन रहा हूँ...',
    notCaught: 'माफ़ कीजिये, मैं समझ नहीं पाया।',
    noSupport: 'इस ब्राउज़र पर वॉयस असिस्टेंट समर्थित नहीं है।',
    sosMsg: 'आपातकालीन अलर्ट! आपके परिवार को सूचित किया जा रहा है।',
    doctorMsg: 'डॉक्टर बुकिंग सूची खोल रहा हूँ।',
    medicineMsg: 'आपकी दैनिक दवाइयां दिखा रहा हूँ।',
    schemesMsg: 'सरकारी योजनाएं खोल रहा हूँ।',
    feedMsg: 'आपका दैनिक समाचार फीड खोल रहा हूँ।',
    familyMsg: 'परिवार संपर्क स्क्रीन खोल रहा हूँ।',
    homeMsg: 'मुख्य डैशबोर्ड पर जा रहा हूँ।',
    songMsg: 'आपके लिए भजन चला रहा हूँ।',
    bookMsg: 'अपॉइंटमेंट बुक की जा रही है।',
    bookDoneMsg: (name) => `${name} के साथ अपॉइंटमेंट बुक हो गई। परिवार को सूचित किया गया।`,
    callMsg: (name) => `${name} को कॉल लगाया जा रहा है।`,
    fallback: (cmd) => `मैंने सुना: "${cmd}"। कहें: मदद, प्रिया को कॉल, दवा दिखाओ, या भजन चलाओ।`,
    title: 'साथी वॉयस असिस्टेंट',
    sayLabel: 'आप कह सकते हैं:',
    tips: ['"मदद!" / "बचाओ"', '"प्रिया को कॉल"', '"दवाइयां दिखाओ"', '"डॉक्टर बुक करो"', '"योजनाएं दिखाओ"', '"होम जाओ"', '"भजन चलाओ"'],
    close: 'बंद करें',
    langLabel: 'भाषा'
  },
  te: {
    listening: 'వింటున్నాను...',
    notCaught: 'క్షమించండి, అర్థం కాలేదు. మళ్ళీ చెప్పండి.',
    noSupport: 'ఈ బ్రౌజర్‌లో వాయిస్ పని చేయదు. Chrome వాడండి.',
    sosMsg: 'అత్యవసర అలర్ట్! మీ కుటుంబానికి సమాచారం ఇవ్వబడుతోంది.',
    doctorMsg: 'డాక్టర్ బుకింగ్ జాబితా తెరుస్తున్నాను.',
    medicineMsg: 'మీ రోజువారీ మందుల రిమైండర్లు చూపిస్తున్నాను.',
    schemesMsg: 'ప్రభుత్వ పథకాలు తెరుస్తున్నాను.',
    feedMsg: 'మీ రోజువారీ ఫీడ్ తెరుస్తున్నాను.',
    familyMsg: 'కుటుంబ సంప్రదింపుల స్క్రీన్ తెరుస్తున్నాను.',
    homeMsg: 'హోమ్ డాష్‌బోర్డ్‌కు వెళ్తున్నాను.',
    songMsg: 'మీ కోసం భక్తి గీతం వాయిస్తున్నాను.',
    bookMsg: 'అపాయింట్‌మెంట్ బుక్ అవుతోంది.',
    bookDoneMsg: (name) => `${name} తో అపాయింట్‌మెంట్ బుక్ అయింది. కుటుంబానికి తెలియజేయబడింది.`,
    callMsg: (name) => `${name} కి కాల్ చేస్తున్నాను.`,
    fallback: (cmd) => `నేను విన్నది: "${cmd}". చెప్పండి: సహాయం, ప్రియా కి కాల్, మందులు చూపించు, లేదా భక్తి పాట.`,
    title: 'సాథి వాయిస్ అసిస్టెంట్',
    sayLabel: 'మీరు చెప్పవచ్చు:',
    tips: ['"సహాయం!" / "ఆపద"', '"ప్రియా కి కాల్"', '"మందులు చూపించు"', '"డాక్టర్ బుక్"', '"పథకాలు చూపించు"', '"హోమ్ వెళ్ళు"', '"భక్తి పాట"'],
    close: 'మూసివేయండి',
    langLabel: 'భాష'
  }
};

// ─── Devotional content per language ─────────────────────────────────────
const DEVOTIONAL_SONG = {
  en: "Jai Hanuman gyan gun sagar, Jai Kapis tihun lok ujagar. Ram doot atulit bal dhama, Anjani putra Pawan sut nama. Begin your day with gratitude and faith. May peace, good health and blessings fill your day.",
  hi: "जय हनुमान ज्ञान गुण सागर। जय कपीस तिहुँ लोक उजागर॥ राम दूत अतुलित बल धामा। अंजनि-पुत्र पवनसुत नामा॥ श्री राम चंद्र कृपालु भजु मन। हरण भव भय दारुणम्॥ आपका दिन मंगलमय हो।",
  te: "జయ హనుమాన జ్ఞాన గుణ సాగర। జయ కపీస తిహుం లోక ఉజాగర॥ రామ దూత అతులిత బల ధామా। అంజని పుత్ర పవన సుత నామా॥ వేంకటేశ్వర స్వామికి నమస్కారం. మీ రోజు శుభంగా ఉండాలి."
};

// ─── speak helper ──────────────────────────────────────────────────────────
function speak(text, langCode) {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const utt = new SpeechSynthesisUtterance(text);
  utt.lang = langCode;
  utt.rate = 0.85;
  utt.pitch = 1.05;
  window.speechSynthesis.speak(utt);
}

// ─── Main VoiceButton Component ───────────────────────────────────────────
export default function VoiceButton({ lang = 'en', onNavigate, onCallContact, onTriggerSos, onAutoBook, onPlaySong, familyContacts = [] }) {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [showOverlay, setShowOverlay] = useState(false);
  const recognitionRef = useRef(null);
  const isListeningRef = useRef(false);

  // Speech lang code mapping
  const speechLang = { en: 'en-IN', hi: 'hi-IN', te: 'te-IN' }[lang] || 'en-IN';
  const T = VOICE_TEXT[lang] || VOICE_TEXT.en;

  // ─── Build & restart recognition ────────────────────────────────────────
  const initRecognition = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return null;
    const rec = new SpeechRecognition();
    rec.continuous = false;
    rec.interimResults = false;
    rec.lang = speechLang;
    rec.onstart = () => { setIsListening(true); setTranscript(T.listening); };
    rec.onerror = (e) => {
      console.warn('Voice error:', e.error);
      setIsListening(false);
      isListeningRef.current = false;
      if (e.error !== 'aborted') {
        setTranscript(T.notCaught);
        // Auto-restart after 2s if overlay still open
        if (showOverlay) setTimeout(() => restartListening(), 2000);
      }
    };
    rec.onend = () => {
      setIsListening(false);
      isListeningRef.current = false;
      // Auto-restart listening if overlay is still open (continuous mode)
      if (showOverlay && isListeningRef.current === false) {
        setTimeout(() => restartListening(), 800);
      }
    };
    rec.onresult = (event) => {
      const text = event.results[0][0].transcript.toLowerCase().trim();
      setTranscript(text);
      handleVoiceCommand(text);
    };
    return rec;
  };

  const restartListening = () => {
    if (!showOverlay) return;
    try {
      const rec = initRecognition();
      if (rec) {
        recognitionRef.current = rec;
        rec.start();
        isListeningRef.current = true;
      }
    } catch (e) { console.warn('restart err', e); }
  };

  // ─── Intent Router ──────────────────────────────────────────────────────
  const handleVoiceCommand = (cmd) => {
    // SOS / Emergency
    if (/help|emergency|sos|danger|fell|fell down|save|मदद|बचाओ|गिर|आपातकाल|సహాయం|ఆపద|పడిపోయాను/.test(cmd)) {
      speak(T.sosMsg, speechLang);
      onTriggerSos();
      setTranscript('🆘 ' + T.sosMsg);
      return;
    }
    // Auto-book doctor
    if (/book|appoint|doctor|डॉक्टर बुक|अपॉइंटमेंट|డాక్టర్ బుక్|అపాయింట్/.test(cmd)) {
      speak(T.bookMsg, speechLang);
      setTranscript('📅 ' + T.bookMsg);
      if (onAutoBook) onAutoBook();
      return;
    }
    // Play devotional song
    if (/play|song|prayer|bhajan|devotional|भजन|चलाओ|प्रार्थना|భక్తి|పాట|పూజ/.test(cmd)) {
      speak(T.songMsg, speechLang);
      setTranscript('🎵 ' + T.songMsg);
      setTimeout(() => {
        onNavigate('feed');
        if (onPlaySong) onPlaySong();
        const songText = DEVOTIONAL_SONG[lang];
        setTimeout(() => speak(songText, speechLang), 1500);
      }, 800);
      return;
    }
    // Navigate: Medicines
    if (/medicine|pill|tablet|reminder|दवा|गोली|మందు|మందులు/.test(cmd)) {
      speak(T.medicineMsg, speechLang);
      setTranscript('💊 ' + T.medicineMsg);
      setTimeout(() => onNavigate('health-medicines'), 800);
      return;
    }
    // Navigate: Schemes
    if (/scheme|yojana|government|pension|योजना|सरकारी|పథకం|ప్రభుత్వం/.test(cmd)) {
      speak(T.schemesMsg, speechLang);
      setTranscript('🏛️ ' + T.schemesMsg);
      setTimeout(() => onNavigate('schemes'), 800);
      return;
    }
    // Navigate: Feed / News
    if (/feed|news|story|stories|समाचार|फीड|వార్తలు|ఫీడ్/.test(cmd)) {
      speak(T.feedMsg, speechLang);
      setTranscript('📰 ' + T.feedMsg);
      setTimeout(() => onNavigate('feed'), 800);
      return;
    }
    // Navigate: Family
    if (/family|contact|परिवार|संपर्क|కుటుంబం|సంప్రదింపు/.test(cmd)) {
      speak(T.familyMsg, speechLang);
      setTranscript('👨‍👩‍👧‍👦 ' + T.familyMsg);
      setTimeout(() => onNavigate('family'), 800);
      return;
    }
    // Navigate: Home
    if (/home|dashboard|back|होम|मुख्य|పीछे|హోమ్|డాష్/.test(cmd)) {
      speak(T.homeMsg, speechLang);
      setTranscript('🏠 ' + T.homeMsg);
      setTimeout(() => onNavigate('home'), 800);
      return;
    }
    // Call a contact
    for (const contact of familyContacts) {
      if (cmd.includes(contact.name.toLowerCase()) || cmd.includes((contact.relation || '').toLowerCase())) {
        const msg = T.callMsg(contact.name);
        speak(msg, speechLang);
        setTranscript('📞 ' + msg);
        setTimeout(() => {
          onNavigate('family');
          if (onCallContact) onCallContact(contact);
        }, 800);
        return;
      }
    }
    // Navigate: Health (generic)
    if (/health|hospital|हेल्थ|health|ఆరోగ్యం/.test(cmd)) {
      speak(T.doctorMsg, speechLang);
      setTranscript('🏥 ' + T.doctorMsg);
      setTimeout(() => onNavigate('health-doctors'), 800);
      return;
    }
    // Fallback
    const msg = T.fallback(cmd);
    speak(msg, speechLang);
    setTranscript('❓ ' + msg);
  };

  // ─── Start / Stop ────────────────────────────────────────────────────────
  const startListening = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) { alert(T.noSupport); return; }
    setShowOverlay(true);
    setTimeout(() => {
      const rec = initRecognition();
      if (rec) { recognitionRef.current = rec; rec.start(); isListeningRef.current = true; }
    }, 200);
  };

  const stopListening = () => {
    isListeningRef.current = false;
    if (recognitionRef.current) {
      try { recognitionRef.current.stop(); } catch (e) { /* ignore */ }
    }
    window.speechSynthesis?.cancel();
    setShowOverlay(false);
    setIsListening(false);
    setTranscript('');
  };

  // Cleanup on unmount
  useEffect(() => () => { stopListening(); }, []);

  return (
    <>
      {/* ── Floating Mic FAB ── */}
      <button
        onClick={showOverlay ? stopListening : startListening}
        className={`voice-assistant-fab ${isListening ? 'listening' : ''} ${showOverlay ? 'open' : ''}`}
        aria-label="Activate voice assistant"
        id="voice-fab-btn"
      >
        <span className="mic-icon">{showOverlay ? '🔴' : '🎙️'}</span>
        <span className="mic-label">{showOverlay ? (isListening ? (lang === 'hi' ? 'सुन रहा' : lang === 'te' ? 'వింటున్నాను' : 'Listening') : (lang === 'hi' ? 'रोकें' : lang === 'te' ? 'ఆపు' : 'Tap to stop')) : (lang === 'hi' ? 'आवाज़' : lang === 'te' ? 'గళం' : 'Voice')}</span>
      </button>

      {/* ── Persistent Voice Modal ── */}
      {showOverlay && (
        <div className="voice-overlay" role="dialog" aria-modal="true" aria-label="Voice Assistant">
          <div className="voice-modal">
            <div className="voice-modal-header">
              <h3>{T.title}</h3>
              <span style={{ fontSize: '13px', color: 'var(--text-muted)', fontWeight: 700 }}>
                {isListening ? '🔴 ' + T.listening.replace('...', '') : '⏸️ Paused'}
              </span>
            </div>

            {/* Waveform */}
            <div className="voice-pulse-container">
              <div className={`voice-wave-ring ring-1 ${isListening ? 'active' : ''}`}></div>
              <div className={`voice-wave-ring ring-2 ${isListening ? 'active' : ''}`}></div>
              <div className={`voice-wave-ring ring-3 ${isListening ? 'active' : ''}`}></div>
              <div className={`voice-mic-circle ${isListening ? 'active' : ''}`} onClick={isListening ? () => { try { recognitionRef.current?.stop(); } catch(e){} } : restartListening}>
                {isListening ? '🎙️' : '▶️'}
              </div>
            </div>

            {/* Transcript */}
            <div className="voice-transcript-box">
              <p className="voice-transcript-text">{transcript || (lang === 'hi' ? 'बोलिए...' : lang === 'te' ? 'చెప్పండి...' : 'Say a command...')}</p>
            </div>

            {/* Tips */}
            <div className="voice-help-tips">
              <p className="tips-title">{T.sayLabel}</p>
              <ul className="tips-list">
                {T.tips.map((tip, i) => <li key={i}>💡 {tip}</li>)}
              </ul>
            </div>

            <button className="voice-close-btn" onClick={stopListening}>{T.close}</button>
          </div>
        </div>
      )}

      <style>{`
        .voice-assistant-fab {
          position: absolute;
          bottom: 86px;
          right: 16px;
          width: 70px;
          height: 70px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--accent), #d97706);
          color: #fff;
          box-shadow: 0 6px 20px var(--accent-glow);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          z-index: 300;
          transition: transform 0.2s, box-shadow 0.2s;
          border: 2px solid rgba(255,255,255,0.2);
        }
        .voice-assistant-fab.open {
          background: linear-gradient(135deg, #6b21a8, #4c1d95);
          box-shadow: 0 6px 20px rgba(107, 33, 168, 0.5);
        }
        .voice-assistant-fab.listening {
          box-shadow: 0 0 24px var(--red), 0 6px 20px rgba(220,38,38,0.4);
          animation: pulse 1.5s infinite;
        }
        .voice-assistant-fab:hover { transform: translateY(-2px); }
        .voice-assistant-fab:active { transform: scale(0.95); }
        .mic-icon { font-size: 24px; line-height: 1; }
        .mic-label { font-size: 10px; font-weight: 800; letter-spacing: 0.4px; margin-top: 2px; text-transform: uppercase; text-align: center; }

        .voice-overlay {
          position: absolute;
          bottom: 80px;
          right: 10px;
          width: 320px;
          max-width: calc(100% - 20px);
          background: var(--bg-surface);
          border-radius: 24px;
          border: 2px solid var(--border-color);
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 14px;
          box-shadow: 0 12px 40px rgba(0,0,0,0.4);
          animation: slideUp 0.3s ease;
          z-index: 299;
        }
        .voice-modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 10px;
        }
        .voice-modal-header h3 {
          font-size: 16px;
          font-weight: 800;
          color: var(--text-primary);
        }

        .voice-pulse-container {
          position: relative;
          width: 90px;
          height: 90px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto;
        }
        .voice-mic-circle {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--accent), #d97706);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 28px;
          z-index: 5;
          cursor: pointer;
          border: 2px solid rgba(255,255,255,0.2);
          box-shadow: 0 4px 12px var(--accent-glow);
          transition: transform 0.2s;
        }
        .voice-mic-circle:hover { transform: scale(1.08); }
        .voice-mic-circle.active {
          background: linear-gradient(135deg, var(--red), #b91c1c);
          box-shadow: 0 4px 16px rgba(220,38,38,0.4);
        }
        .voice-wave-ring {
          position: absolute;
          border-radius: 50%;
          border: 2px solid var(--accent);
          opacity: 0;
          z-index: 1;
        }
        .voice-wave-ring.ring-1 { width: 60px; height: 60px; }
        .voice-wave-ring.ring-2 { width: 60px; height: 60px; border-color: #f6ad55; }
        .voice-wave-ring.ring-3 { width: 60px; height: 60px; border-color: var(--red); }
        .voice-wave-ring.active { animation: ring-expand 1.8s infinite ease-out; }
        .voice-wave-ring.ring-2.active { animation-delay: 0.6s; }
        .voice-wave-ring.ring-3.active { animation-delay: 1.2s; }
        @keyframes ring-expand {
          0% { transform: scale(1); opacity: 0.8; }
          100% { transform: scale(2.4); opacity: 0; }
        }

        .voice-transcript-box {
          background: rgba(128,128,128,0.08);
          border-radius: 10px;
          padding: 12px 14px;
          min-height: 52px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--border-color);
        }
        .voice-transcript-text {
          font-size: 15px;
          font-weight: 700;
          color: var(--text-primary);
          text-align: center;
          font-style: italic;
          line-height: 1.4;
        }

        .voice-help-tips {
          background: rgba(128,128,128,0.04);
          border: 1px solid var(--border-color);
          border-radius: 12px;
          padding: 10px 14px;
        }
        .tips-title {
          font-size: 12px;
          font-weight: 800;
          text-transform: uppercase;
          color: var(--accent);
          margin-bottom: 6px;
          letter-spacing: 0.5px;
        }
        .tips-list {
          list-style: none;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4px;
        }
        .tips-list li {
          font-size: 12px;
          font-weight: 700;
          color: var(--text-secondary);
        }

        .voice-close-btn {
          width: 100%;
          padding: 12px;
          border-radius: 10px;
          border: 2px solid var(--border-color);
          background: transparent;
          color: var(--text-secondary);
          font-size: 15px;
          font-weight: 800;
          cursor: pointer;
          transition: all 0.2s;
          font-family: var(--font);
        }
        .voice-close-btn:hover {
          background: rgba(128,128,128,0.1);
          color: var(--text-primary);
        }
      `}</style>
    </>
  );
}
