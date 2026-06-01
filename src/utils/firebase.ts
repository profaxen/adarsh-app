import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getStorage } from 'firebase/storage';

// Your web app's Firebase configuration 
const firebaseConfig = { 
  apiKey: "AIzaSyC6K56pUYC7hLppZXF0jlYzyg5XoCdvA8w", 
  authDomain: "adarsh-app-41389.firebaseapp.com", 
  projectId: "adarsh-app-41389", 
  storageBucket: "adarsh-app-41389.firebasestorage.app", 
  messagingSenderId: "963729841834", 
  appId: "1:963729841834:web:94ab82b5d0e18404e83ad3", 
  measurementId: "G-8TGQL42N1L" 
}; 

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);

export default app;
