// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"; // ✅ auth chahiye, analytics optional

const firebaseConfig = {
  apiKey: "AIzaSyCgCcFUfOpHJ1sNWcjLTk4jr9taUlMX958",
  authDomain: "my-project-33e6d.firebaseapp.com",
  projectId: "my-project-33e6d",
  storageBucket: "my-project-33e6d.appspot.com",  // ✅ fix this line
  messagingSenderId: "144373064863",
  appId: "1:144373064863:web:50811ed16e1c4cf7e8eeaa",
  measurementId: "G-M2PQLVKPR1"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app); // ✅ export auth for use in login/signup
