import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
  deleteUser
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";
const firebaseConfig = {
  apiKey: "AIzaSyBXK6KKX2CRNpK085Ckof0cy-YUhx79s6I",
  authDomain: "myapp-2beb2.firebaseapp.com",
  databaseURL: "https://myapp-2beb2-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "myapp-2beb2",
  storageBucket: "myapp-2beb2.firebasestorage.app",
  messagingSenderId: "905422920060",
  appId: "1:905422920060:web:d5b3896c921c5ac6afacf9",
  measurementId: "G-FMDYE79FXN"
};
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
export {
  auth, db, getAuth, GoogleAuthProvider, signInWithPopup, signInWithEmailAndPassword,
  createUserWithEmailAndPassword, onAuthStateChanged, signOut, collection, addDoc, deleteUser
};
