import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDARLMGxusVHrhjFdMnMZRey951ewGAkzM",
  authDomain: "tzd-jan-sewa-kendra.firebaseapp.com",
  projectId: "tzd-jan-sewa-kendra",
  storageBucket: "tzd-jan-sewa-kendra.firebasestorage.app",
  messagingSenderId: "592519976985",
  appId: "1:592519976985:web:7e68442e46ef77170bf288",
  measurementId: "G-B6Y5WRNHY0"
};
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

// Yahan apna Admin Email likhein
export const ADMIN_EMAIL = "admin@tzd.com";