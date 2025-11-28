// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyDu6wLxm1qTltvMz3ZpsZTMWtyJlFxfcBc",
  authDomain: "as-papa-here.firebaseapp.com",
  databaseURL: "https://as-papa-here-default-rtdb.firebaseio.com",
  projectId: "as-papa-here",
  storageBucket: "as-papa-here.firebasestorage.app",
  messagingSenderId: "1051172137132",
  appId: "1:1051172137132:web:d78c229ff6ba76b5c31709",
  measurementId: "G-TBYY0R0297"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };