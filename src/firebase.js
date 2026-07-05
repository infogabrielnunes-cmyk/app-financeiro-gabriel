import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getMessaging, getToken as getNotificationToken } from "firebase/messaging";

const firebaseConfig = {
  apiKey: "AIzaSyCzCzN9mvRK55diTgRslH_os2Dj2i8Daxg",
  authDomain: "app-financeiro-gabriel.firebaseapp.com",
  projectId: "app-financeiro-gabriel",
  storageBucket: "app-financeiro-gabriel.firebasestorage.app",
  messagingSenderId: "527353041307",
  appId: "1:527353041307:web:eb934f9615f8729639913e",
  measurementId: "G-T2HFCBW015"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);

try {
  export const messaging = getMessaging(app);
} catch (e) {
  console.log("Messaging not available");
}

export default app;
