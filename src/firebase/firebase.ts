

import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBXIusJBCfuMHm5TsYfvd_USvSY0ut_hxE",
  authDomain: "bloom-and-box-2d4c9.firebaseapp.com",
  projectId: "bloom-and-box-2d4c9",
  storageBucket: "bloom-and-box-2d4c9.firebasestorage.app",
  messagingSenderId: "500939751700",
  appId: "1:500939751700:web:4d96281b0c9f5883998201",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const googleProvider = new GoogleAuthProvider();

export const db = getFirestore(app);