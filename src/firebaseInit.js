// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore"
import { getAuth } from "firebase/auth"
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBGoT3Oz20R3N--DcAL2XDCXl2P0Co1dBA",
  authDomain: "swan-fsab-database.firebaseapp.com",
  projectId: "swan-fsab-database",
  storageBucket: "swan-fsab-database.firebasestorage.app",
  messagingSenderId: "274983851311",
  appId: "1:274983851311:web:d5c52f094082416b58bdda"
};
// Initialize Firebase
const app = initializeApp(firebaseConfig)

// Export services so other files can use them
export const auth = getAuth(app)
export const db = getFirestore(app)