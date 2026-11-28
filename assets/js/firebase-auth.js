
import { initializeApp } from "firebase/app";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile
} from "firebase/auth";

// PhishGuard Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyBqikuiC3rWJ00Nopk_4ayEPoat9fzZtjE",
  authDomain: "phishguard-78449.firebaseapp.com",
  projectId: "phishguard-78449",
  storageBucket: "phishguard-78449.firebasestorage.app",
  messagingSenderId: "1099356382201",
  appId: "1:1099356382201:web:d2875c5e8ccde9893f9328",
  measurementId: "G-ND3WH8LS84"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication
const auth = getAuth(app);

// Export Authentication Functions
export {
  auth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile
};
