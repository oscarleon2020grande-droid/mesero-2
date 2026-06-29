import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";

import {
  getFirestore,
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  doc,
  updateDoc,
  onSnapshot,
  query,
  where
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";
// Config
const firebaseConfig = {
  apiKey: "AIzaSyCNAEdxg7sEYhmtpu0AArf1fDckkWgSzso",
  authDomain: "interfas-614d9.firebaseapp.com",
  projectId: "interfas-614d9",
  storageBucket: "interfas-614d9.appspot.com",
  messagingSenderId: "176854552590",
  appId: "1:176854552590:web:17e21dd42a8e58d96aec5f"
};

// Init
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

// exports correctos
export {
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  doc,
  updateDoc,
  onSnapshot,
  query,
  where
};