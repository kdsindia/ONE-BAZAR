// APNA FIREBASE CONFIG YAHAN PASTE KAREIN
const firebaseConfig = {
  apiKey: "YAHAN_APNI_API_KEY_DALEIN",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Firebase Initialize
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();

// 100% OFFLINE AUTO-SYNC ENABLE KARNA (IndexedDB)
db.enablePersistence({ synchronizeTabs: true })
  .then(() => {
    console.log("One Bazar Offline Engine Ready!");
  })
  .catch((err) => {
    if (err.code == 'failed-precondition') {
      console.warn("Multiple tabs open hain, offline sync ek tab mein chalega.");
    } else if (err.code == 'unimplemented') {
      console.warn("Browser offline persistence support nahi karta.");
    }
  });

// Live Online / Offline Status Indicator Helper
function initNetworkMonitor(badgeElementId) {
  const updateStatus = () => {
    const el = document.getElementById(badgeElementId);
    if (!el) return;
    if (navigator.onLine) {
      el.innerHTML = '<i class="fas fa-wifi mr-1"></i> Online (Auto-Sync Active)';
      el.className = 'px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700 flex items-center';
    } else {
      el.innerHTML = '<i class="fas fa-plane-slash mr-1"></i> Offline Mode (Local Save)';
      el.className = 'px-3 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-700 flex items-center animate-pulse';
    }
  };
  window.addEventListener('online', updateStatus);
  window.addEventListener('offline', updateStatus);
  updateStatus();
}

// Service Worker Register (PWA ke liye)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js')
      .then(() => console.log('One Bazar PWA Registered'))
      .catch(err => console.error('SW Error:', err));
  });
}
