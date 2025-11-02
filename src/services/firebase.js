import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
 apiKey: "AIzaSyB_X4XZ5dE-qNAVLE4HMxVN8YTkxkHMiCM",
  authDomain: "movie-review-platform-38ab8.firebaseapp.com",
  projectId: "movie-review-platform-38ab8",
  storageBucket: "movie-review-platform-38ab8.firebasestorage.app",
  messagingSenderId: "463280559853",
  appId: "1:463280559853:web:90e815d885fc00a4311ee4"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export default app;