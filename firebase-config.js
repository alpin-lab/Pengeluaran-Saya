// Ganti nilai kosong di bawah dengan konfigurasi dari proyek Firebase kamu
window.// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBCz8w27m33ktE_5prrT5nWUxBRqVyeIdk",
  authDomain: "pengeluaran-saya.firebaseapp.com",
  projectId: "pengeluaran-saya",
  storageBucket: "pengeluaran-saya.firebasestorage.app",
  messagingSenderId: "1097883074517",
  appId: "1:1097883074517:web:5320e9cbec10f38c74075c",
  measurementId: "G-HXDZ13W6N6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
