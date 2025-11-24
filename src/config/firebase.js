import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDibWtnjbJUOYSG3Vyz9ByhRqZrDOFnLG0",
  authDomain: "ace-destinations.firebaseapp.com",
  projectId: "ace-destinations",
  storageBucket: "ace-destinations.firebasestorage.app",
  messagingSenderId: "754820376236",
  appId: "1:754820376236:web:b63aff6db608e0f309e109"
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)

// Initialize Firestore
export const db = getFirestore(app)

// Initialize Storage
export const storage = getStorage(app)

export default app

