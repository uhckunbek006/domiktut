import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAVDgA1QqO_7Xvu05K9IQUPCLyskPNc0qI",
  authDomain: "domikk-65804.firebaseapp.com",
  projectId: "domikk-65804",
  storageBucket: "domikk-65804.firebasestorage.app",
  messagingSenderId: "197789928823",
  appId: "1:197789928823:web:bdf865076bcbdf72cba572",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export default app;
