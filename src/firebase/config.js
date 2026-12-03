// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBZ6qrKZGgllR2xjpG2lQFnda4feAF0Rxg",
  authDomain: "brote-tienda.firebaseapp.com",
  projectId: "brote-tienda",
  storageBucket: "brote-tienda.firebasestorage.app",
  messagingSenderId: "486224773171",
  appId: "1:486224773171:web:40fae631da989854ba6346"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

//para el login
const auth = getAuth(app);

export { db, auth };
