import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  projectId: "office-vegas-app-2026",
  appId: "1:766318492044:web:796e8540e6df22dc4fbea9",
  storageBucket: "office-vegas-app-2026.firebasestorage.app",
  apiKey: "AIzaSyBRUavChUGC1q8MQMlitQ78OGE3O6encgw",
  authDomain: "office-vegas-app-2026.firebaseapp.com",
  messagingSenderId: "766318492044",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Services
export const db = getFirestore(app);
export const auth = getAuth(app);

export default app;
