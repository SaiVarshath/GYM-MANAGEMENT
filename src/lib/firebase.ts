// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  "projectId": "fitness-hub-6nukc",
  "appId": "1:368298112764:web:360f72e13ca5b159948979",
  "storageBucket": "fitness-hub-6nukc.firebasestorage.app",
  "apiKey": "AIzaSyBdHNm6wg3LXv27q78F2NYbzwV_vSPB2dQ",
  "authDomain": "fitness-hub-6nukc.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "368298112764"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
