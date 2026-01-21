import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyA02BGH8yL9si9101iY-ehhXJt1jYbM28k",
  authDomain: "manpower-demo.firebaseapp.com",
  projectId: "manpower-demo",
  storageBucket: "manpower-demo.firebasestorage.app",
  messagingSenderId: "850979733929",
  appId: "1:850979733929:web:19f7a442a28c1f1d8384b8",
  measurementId: "G-8GY5CW86QR"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };
