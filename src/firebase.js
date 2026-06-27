// Import the functions you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Firebase configuration
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "shankar-child-neuro-centre.firebaseapp.com",
  projectId: "shankar-child-neuro-centre",
  storageBucket: "shankar-child-neuro-centre.firebasestorage.app",
  messagingSenderId: "367189863844",
  appId: "1:367189863844:web:025af062fd366508d3a531",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
const db = getFirestore(app);

// Export Firestore
export { db };