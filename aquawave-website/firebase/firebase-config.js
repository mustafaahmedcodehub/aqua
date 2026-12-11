// 1. Import Firebase App
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";

// 2. Import Firestore
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";

// 3. Firebase Configuration
const firebaseConfig = {
    apiKey: "AIzaSyCVukmnpr8JeAXv-C6onfF06IXGREDAX00",
    authDomain: "aquawave-a698a.firebaseapp.com",
    projectId: "aquawave-a698a",
    storageBucket: "aquawave-a698a.firebasestorage.app",
    messagingSenderId: "966046659020",
    appId: "1:966046659020:web:25ae341d1bc2e14f5ead69",
    measurementId: "G-887PYTLX6W"
};

// 4. Initialize Firebase
const app = initializeApp(firebaseConfig);

// 5. Initialize Firestore
export const db = getFirestore(app);

// Export Firebase App
export { app };