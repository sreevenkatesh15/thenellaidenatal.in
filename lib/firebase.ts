import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD__K6z8hKpDTrDWupfZ_c5R3QSVDv02m0",
  authDomain: "ndcdentalcare-fdf24.firebaseapp.com",
  projectId: "ndcdentalcare-fdf24",
  storageBucket: "ndcdentalcare-fdf24.firebasestorage.app",
  messagingSenderId: "+916374926377",
  appId: "1:852944890076:web:fecd65d0fa4486753d2c19",
  measurementId: "G-KK9KFESXV3",
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const db = getFirestore(app);
