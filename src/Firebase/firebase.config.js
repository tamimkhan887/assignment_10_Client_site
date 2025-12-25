import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
const firebaseConfig = {
  apiKey: "AIzaSyDDONw4h1Xruoazbk4ZIJiFwEssNXD0byw",
  authDomain: "sculptery-97914.firebaseapp.com",
  projectId: "sculptery-97914",
  storageBucket: "sculptery-97914.firebasestorage.app",
  messagingSenderId: "1046922366752",
  appId: "1:1046922366752:web:fdc638d3ae672873455145"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
export default auth;