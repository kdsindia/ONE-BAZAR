const firebaseConfig = {
  apiKey: "AIzaSyBDo1QmtLDsXVlmwxrUkufaYei7lAAjG6w",
  authDomain: "one-bazar-4f126.firebaseapp.com",
  projectId: "one-bazar-4f126",
  storageBucket: "one-bazar-4f126.firebasestorage.app",
  messagingSenderId: "111101711058",
  appId: "1:111101711058:web:4bffde5630bd24a7b0d30b",
  measurementId: "G-0M59Q6RTTY"
};

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();

// 100% OFFLINE AUTO-SYNC ENABLE (IndexedDB)
db.enablePersistence({ synchronizeTabs: true }).catch((err) => {
  console.warn("Offline persistence note:", err.code);
});

// Live Online / Offline Status Badge
function initNetworkMonitor(badgeElementId) {
  const updateStatus = () => {
    const el = document.getElementById(badgeElementId);
    if (!el) return;
    if (navigator.onLine) {
      el.innerHTML = '<i class="fas fa-wifi mr-1.5"></i> Online (Auto-Sync)';
      el.className = 'px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-700 flex items-center';
    } else {
      el.innerHTML = '<i class="fas fa-plane-slash mr-1.5"></i> Offline Mode (Local Save)';
      el.className = 'px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 flex items-center animate-pulse';
    }
  };
  window.addEventListener('online', updateStatus);
  window.addEventListener('offline', updateStatus);
  updateStatus();
}

// Service Worker Register
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(err => console.warn('SW:', err));
  });
}
