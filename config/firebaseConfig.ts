import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyACYTvaa3Ud8S2ookcC7bI7wT9UgExt7LY",
  authDomain: "uaspab-f0d41.firebaseapp.com",
  projectId: "uaspab-f0d41",
  storageBucket: "uaspab-f0d41.firebasestorage.app",
  messagingSenderId: "646079847180",
  appId: "1:646079847180:web:4cfc6bdf744be0554f0729"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
