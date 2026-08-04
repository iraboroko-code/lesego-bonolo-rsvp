// ============================================================
// FIREBASE CONFIG — Lesego & Bonolo RSVP backend
// ============================================================
// This one file controls the backend for BOTH:
//   - confirmation-web-invitation.html (where guests submit RSVPs)
//   - rsvp-responses.html (where the host views RSVPs)
//
// Follow the setup guide (SETUP-BACKEND.md) to create a free
// Firebase project, then paste your own values below.
// Until you do, RSVPs will just save to the guest's own
// browser instead of a shared, central place.
// ============================================================

window.LB_FIREBASE_CONFIG = {
  apiKey: "AIzaSyCAmDo9uUufABEvKk0W3TEwZlb04-9aBy4",
  authDomain: "lesego-bonolo-rsvp.firebaseapp.com",
  projectId: "lesego-bonolo-rsvp",
  storageBucket: "lesego-bonolo-rsvp.firebasestorage.app",
  messagingSenderId: "1010798971332",
  appId: "1:1010798971332:web:47e8570482af6947a9fc91"
};

// Firebase Authentication only supports email/password identifiers,
// so host "usernames" are converted to a fake email behind the
// scenes (e.g. "host1" becomes "host1@lb-rsvp-host.local"). Guests
// never see this — hosts just type a plain username.
window.LB_USERNAME_DOMAIN = "lb-rsvp-host.local";

window.lbUsernameToEmail = function(username){
  return String(username || "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "") + "@" + window.LB_USERNAME_DOMAIN;
};
