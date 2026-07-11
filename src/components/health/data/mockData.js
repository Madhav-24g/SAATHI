// Mock data for SAATHI Healthcare Module

export const doctors = [
  {
    id: "d1",
    name: "Dr. Priya Sharma",
    specialty: "Cardiologist",
    hospital: "Apollo Hospital",
    nextSlot: "Tomorrow, 10:30 AM",
    language: ["Hindi", "English"],
    rating: 4.9,
    experience: "22 yrs",
  },
  {
    id: "d2",
    name: "Dr. Ramesh Gupta",
    specialty: "General Physician",
    hospital: "Max Healthcare",
    nextSlot: "Today, 4:00 PM",
    language: ["Hindi", "English", "Punjabi"],
    rating: 4.7,
    experience: "18 yrs",
  },
  {
    id: "d3",
    name: "Dr. Sunita Rao",
    specialty: "Diabetologist",
    hospital: "Fortis Hospital",
    nextSlot: "Mon, 11:00 AM",
    language: ["Hindi", "Telugu", "English"],
    rating: 4.8,
    experience: "15 yrs",
  },
  {
    id: "d4",
    name: "Dr. Anil Mehta",
    specialty: "Orthopedic",
    hospital: "AIIMS Delhi",
    nextSlot: "Wed, 9:00 AM",
    language: ["Hindi", "English"],
    rating: 4.6,
    experience: "25 yrs",
  },
];

export const medicineReminders = [
  {
    id: "m1",
    time: "9:00 AM",
    name: "BP Tablet",
    dosage: "1 tablet",
    note: "Take after breakfast",
    color: "#e74c3c",
  },
  {
    id: "m2",
    time: "2:00 PM",
    name: "Vitamin D3",
    dosage: "1 capsule",
    note: "Take with lunch",
    color: "#f39c12",
  },
  {
    id: "m3",
    time: "9:00 PM",
    name: "Sugar Tablet",
    dosage: "1 tablet",
    note: "Take after dinner",
    color: "#27ae60",
  },
];

export const prescriptions = [
  {
    id: "p1",
    date: "15 Jun 2025",
    doctor: "Dr. Priya Sharma",
    hospital: "Apollo Hospital",
    diagnosis: "Hypertension – Stage 1",
    medicines: ["Amlodipine 5mg", "Telmisartan 40mg"],
    followUp: "15 Jul 2025",
  },
  {
    id: "p2",
    date: "02 Apr 2025",
    doctor: "Dr. Sunita Rao",
    hospital: "Fortis Hospital",
    diagnosis: "Type 2 Diabetes – Controlled",
    medicines: ["Metformin 500mg", "Glimepiride 1mg"],
    followUp: "02 Jun 2025",
  },
  {
    id: "p3",
    date: "10 Jan 2025",
    doctor: "Dr. Ramesh Gupta",
    hospital: "Max Healthcare",
    diagnosis: "Seasonal Flu & Vitamin D Deficiency",
    medicines: ["Vitamin D3 60K", "Oseltamivir 75mg"],
    followUp: "25 Jan 2025",
  },
];

export const nearbyHospitals = [
  {
    id: "h1",
    name: "Apollo Hospital",
    distance: "1.2 km",
    phone: "1800-102-8586",
    type: "Multi-Speciality",
  },
  {
    id: "h2",
    name: "Max Healthcare",
    distance: "2.5 km",
    phone: "011-26515050",
    type: "Emergency Care",
  },
  {
    id: "h3",
    name: "AIIMS Trauma Centre",
    distance: "3.8 km",
    phone: "011-26588500",
    type: "Trauma & Emergency",
  },
];
