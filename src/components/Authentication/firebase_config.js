// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyARKY8mlaj7XjGdf94YXoSx5slNGqKYPs0",
  authDomain: "snuggle-549fb.firebaseapp.com",
  projectId: "snuggle-549fb",
  storageBucket: "snuggle-549fb.firebasestorage.app",
  messagingSenderId: "330893811846",
  appId: "1:330893811846:web:1823977dac25d38a947107",
  measurementId: "G-Q0QGD6DQZ9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth()
const provider = new GoogleAuthProvider()

export {auth, provider}