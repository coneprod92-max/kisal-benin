
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCQEYFmo2woh8YAYdI4zuyFk9cAW0xCn2U",
  authDomain: "kisal-benin.firebaseapp.com",
  projectId: "kisal-benin",
  storageBucket: "kisal-benin.firebasestorage.app",
  messagingSenderId: "921407990249",
  appId: "1:921407990249:web:e36fb725179e98ca00c378",
  measurementId: "G-KGB7KN7PM0"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
