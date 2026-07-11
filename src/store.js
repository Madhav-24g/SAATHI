/* ============================================================
   store.js — Local data store for SAATHI
   ============================================================ */

const STORAGE_KEY = 'saathi_last_checkin';

export function getLastCheckIn() {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? Number(raw) : null;
}
export function setLastCheckIn(timestamp) {
  localStorage.setItem(STORAGE_KEY, String(timestamp));
}
export function clearLastCheckIn() {
  localStorage.removeItem(STORAGE_KEY);
}
export function getMemory(key) {
  try { return localStorage.getItem(`saathi_${key}`); } catch { return null; }
}
export function setMemory(key, value) {
  try { localStorage.setItem(`saathi_${key}`, value); } catch { /* ignore */ }
}

/* ── Family Contacts with trilingual names/relations ─────────────── */
export const familyContacts = [
  {
    id: 1,
    name: 'Rahul',
    nameHi: 'राहुल',
    nameTe: 'రాహుల్',
    relation: 'Son',
    relationHi: 'बेटा',
    relationTe: 'కొడుకు',
    phone: '+91 98765 43210',
    photoUrl: 'https://api.dicebear.com/9.x/personas/svg?seed=Rahul&backgroundColor=b6e3f4',
  },
  {
    id: 2,
    name: 'Priya',
    nameHi: 'प्रिया',
    nameTe: 'ప్రియ',
    relation: 'Daughter',
    relationHi: 'बेटी',
    relationTe: 'కూతురు',
    phone: '+91 98765 43211',
    photoUrl: 'https://api.dicebear.com/9.x/personas/svg?seed=Priya&backgroundColor=ffd5dc',
  },
  {
    id: 3,
    name: 'Anita',
    nameHi: 'अनीता',
    nameTe: 'అనిత',
    relation: 'Daughter-in-law',
    relationHi: 'बहू',
    relationTe: 'కోడలు',
    phone: '+91 98765 43212',
    photoUrl: 'https://api.dicebear.com/9.x/personas/svg?seed=Anita&backgroundColor=d1fae5',
  },
  {
    id: 4,
    name: 'Dr. Mehta',
    nameHi: 'डॉ. मेहता',
    nameTe: 'డా. మెహతా',
    relation: 'Family Doctor',
    relationHi: 'परिवार के डॉक्टर',
    relationTe: 'కుటుంబ వైద్యుడు',
    phone: '+91 98765 43213',
    photoUrl: 'https://api.dicebear.com/9.x/personas/svg?seed=DrMehta&backgroundColor=e0e7ff',
  },
];
