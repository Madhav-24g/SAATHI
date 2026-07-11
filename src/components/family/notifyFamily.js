/* ============================================================
   notifyFamily.js — Generic family notification function
   
   Exported so any module (Healthcare, SOS, Wellbeing, etc.)
   can call:  notifyFamily("Appointment booked for 3 PM")
   
   Returns a banner-config object that the FamilyScreen
   renders via NotificationBanner.
   ============================================================ */

/**
 * Creates a notification directed at the primary family contact.
 *
 * @param {string} details — Free-form message string
 *   e.g. "Appointment booked for 3 PM"
 *        "Wellbeing check missed"
 *        "SOS triggered — fall detected"
 * @param {object}  [options]
 * @param {string}  [options.contactName]  — Override primary contact name
 * @param {'info'|'warning'|'emergency'} [options.type] — Banner colour
 * @returns {{ id: number, message: string, type: string, timestamp: number }}
 */
export function createNotification(details, options = {}) {
  const contactName = options.contactName || 'Rahul';   // default primary contact
  const type = options.type || 'info';

  return {
    id: Date.now() + Math.random(),
    message: `Notified ${contactName}: ${details}`,
    type,
    timestamp: Date.now(),
  };
}
