// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyCeQv9roqWdaKKzT8KstznvbrteShn-BnA",
    authDomain: "boss-98ad9.firebaseapp.com",
    projectId: "boss-98ad9",
    storageBucket: "boss-98ad9.firebasestorage.app",
    messagingSenderId: "571287735868",
    appId: "1:571287735868:web:296b5b2c195be20b5afd39"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);