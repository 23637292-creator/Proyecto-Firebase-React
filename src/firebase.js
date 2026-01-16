import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDJVEz7eGqn0dqBhXnmA-d9qvWIjyLaqww",
  authDomain: "proyecto-012026.firebaseapp.com",
  projectId: "proyecto-012026",
  storageBucket: "proyecto-012026.firebasestorage.app",
  messagingSenderId: "331930055400",
  appId: "1:331930055400:web:d6fabf43c821d4b0b18f5d"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
