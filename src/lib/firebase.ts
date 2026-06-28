import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore, doc, getDocFromServer } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyC_NJ8KaCvR1FNvOWzU-lljFO_ytcotuKA",
  authDomain: "study-with-shaklain-nasari.firebaseapp.com",
  projectId: "study-with-shaklain-nasari",
  storageBucket: "study-with-shaklain-nasari.firebasestorage.app",
  messagingSenderId: "440047196233",
  appId: "1:440047196233:web:5833f916aea6b55a194798",
  measurementId: "G-6LMPQ76F4P"
};

// Initialize Firebase App
const app = initializeApp(firebaseConfig);

// Initialize Services
export const db = getFirestore(app);
export const auth = getAuth();

// CRITICAL CONSTRAINT: Test the database connection from server on boot
async function validateDatabaseHandshake() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection_handshake'));
    console.log("Firebase connection established successfully.");
  } catch (error) {
    if (error instanceof Error && error.message.includes('offline')) {
      console.warn("Please check your Firebase configuration or networks. The client is currently offline.");
    }
  }
}

validateDatabaseHandshake();
