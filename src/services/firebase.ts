// Import Firebase modules
import { initializeApp } from "firebase/app";

import {
  getAuth
} from "firebase/auth";


import {
  getFirestore
} from "firebase/firestore";


import {
  getStorage
} from "firebase/storage";


const firebaseConfig = {


  apiKey: "AIzaSyAmJSgMu8ygzk4mtofsRVBF43yd492FFEo",


  authDomain: "ai-safety-app-68c6e.firebaseapp.com",


  projectId: "ai-safety-app-68c6e",


  storageBucket: "ai-safety-app-68c6e.firebasestorage.app",


  messagingSenderId: "105142392242",


  appId: "1:105142392242:web:2f34117117569c9e1540ab"


};






// Initialize Firebase application

const app = initializeApp(firebaseConfig);







// Firebase Authentication
// Used for:
// - User Register
// - User Login
// - Google Sign In

export const auth = getAuth(app);








// Firestore Database
// Used for:
// - User profile details
// - Emergency contacts
// - SOS history
// - GPS location records
// - AI safety reports

export const db = getFirestore(app);

export const storage = getStorage(app);








// Export Firebase app

export default app;