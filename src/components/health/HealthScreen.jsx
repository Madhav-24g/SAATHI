import React, { useState, useRef, useEffect } from "react";
import DoctorList from "./DoctorList";
import BookingFlow from "./BookingFlow";
import MedicineReminders from "./MedicineReminders";
import MedicalHistory from "./MedicalHistory";
import EmergencySOS from "./EmergencySOS";
import { medicineReminders, prescriptions } from "./data/mockData";
import "./health.css";

/* ── Tab definitions ── */
const TABS = [
  { id: "doctors", label: "Doctors", icon: "👨‍⚕️" },
  { id: "medicines", label: "Medicines", icon: "💊" },
  { id: "history", label: "History", icon: "📁" },
  { id: "emergency", label: "SOS", icon: "🆘" },
];

/**
 * HealthScreen — SAATHI Healthcare Module
 *
 * Props:
 *   doctors        — array of doctor objects
 *   notifyFamily   — function(appointmentDetails) called when family is notified
 *   getMemory      — function(key) → reads from localStorage (provided by parent)
 *   setMemory      — function(key, value) → writes to localStorage (provided by parent)
 */
export default function HealthScreen({ doctors, notifyFamily, getMemory, setMemory, initialTab = "doctors" }) {
  const [activeTab, setActiveTab] = useState(initialTab);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [preferredDoctor, setPreferredDoctor] = useState(null);
  const sosRef = useRef(null);

  // Sync active tab with prop changes
  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  // Load preferred doctor from memory on mount
  useEffect(() => {
    if (getMemory) {
      const stored = getMemory("preferredDoctor");
      if (stored) {
        try {
          setPreferredDoctor(JSON.parse(stored));
        } catch {
          setPreferredDoctor(null);
        }
      }
    }
  }, [getMemory]);

  /* ── Update preferred doctor when memory changes ── */
  const handleSetMemory = (key, value) => {
    if (setMemory) setMemory(key, value);
    if (key === "preferredDoctor") {
      try {
        setPreferredDoctor(JSON.parse(value));
      } catch {
        /* ignore */
      }
    }
  };

  const handleSelectDoctor = (doc) => {
    setSelectedDoctor(doc);
  };

  const handleBookingComplete = () => {
    setSelectedDoctor(null);
    setActiveTab("doctors");
  };

  /* ── Render active screen content ── */
  const renderContent = () => {
    // If a doctor is selected, show the booking flow regardless of tab
    if (selectedDoctor) {
      return (
        <BookingFlow
          doctor={selectedDoctor}
          onBack={() => setSelectedDoctor(null)}
          onBookingComplete={handleBookingComplete}
          notifyFamily={notifyFamily}
          setMemory={handleSetMemory}
        />
      );
    }

    switch (activeTab) {
      case "doctors":
        return (
          <DoctorList
            doctors={doctors}
            onSelectDoctor={handleSelectDoctor}
            preferredDoctor={preferredDoctor}
          />
        );
      case "medicines":
        return <MedicineReminders reminders={medicineReminders} />;
      case "history":
        return <MedicalHistory prescriptions={prescriptions} />;
      case "emergency":
        return <EmergencySOS onTriggerRef={sosRef} />;
      default:
        return null;
    }
  };

  return (
    <div className="health-screen" style={{ display: 'flex', flexDirection: 'column', flex: 1, height: '100%', overflow: 'hidden' }}>
      {/* Header */}
      <header className="app-header" role="banner">
        <div className="header-left">
          <span className="header-logo" aria-hidden="true">❤️</span>
          <span className="header-brand">SAATHI Health</span>
        </div>
        <div className="header-right">
          <span className="header-greeting">Namaste, Rajesh ji 🙏</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="app-content" role="main" style={{ flex: 1, overflowY: 'auto' }}>
        {renderContent()}
      </main>

      {/* Bottom Tab Bar */}
      {!selectedDoctor && (
        <nav className="tab-bar" role="tablist" aria-label="Healthcare sections">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={activeTab === tab.id}
              aria-controls={`panel-${tab.id}`}
              className={`tab-btn ${activeTab === tab.id ? "tab-active" : ""} ${
                tab.id === "emergency" ? "tab-sos" : ""
              }`}
              onClick={() => setActiveTab(tab.id)}
            >
              <span className="tab-icon" aria-hidden="true">{tab.icon}</span>
              <span className="tab-label">{tab.label}</span>
            </button>
          ))}
        </nav>
      )}
    </div>
  );
}
