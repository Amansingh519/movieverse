import { initializeApp } from "firebase/app"

import { getAuth } from "firebase/auth"

import { getFirestore } from "firebase/firestore"

const firebaseConfig = {

  apiKey: "AIzaSyCxxuIC78nH6OPS6vID1hvKNJR56eduX-o",

  authDomain: "movieverse-7eaa6.firebaseapp.com",

  projectId: "movieverse-7eaa6",

  storageBucket: "movieverse-7eaa6.firebasestorage.app",

  messagingSenderId: "990557665101",

  appId: "1:990557665101:web:06a65a24e2966143412904",

  measurementId: "G-W8B8GCLEY3"

}

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)

export const db = getFirestore(app)