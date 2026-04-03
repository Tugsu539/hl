// Firebase-ийн хэрэгцээт функцүүдийг импортлох
import { initializeApp } from "firebase/app";
// Хэрэв өгөгдлийн сан ашиглах бол (жишээ нь Firestore):
// import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCH7ltzUwe_1vuW8JUxJtLUsu3-k-rM9m0",
  authDomain: "project-3316418071196430250.firebaseapp.com",
  projectId: "project-3316418071196430250",
  storageBucket: "project-3316418071196430250.firebasestorage.app",
  messagingSenderId: "1033568498273",
  appId: "1:1033568498273:web:db444e55c719f318e87020"
};

// Firebase-ийг идэвхжүүлэх
const app = initializeApp(firebaseConfig);

// Жишээ нь: Firestore ашиглах бол
// const db = getFirestore(app);

console.log("Firebase амжилттай холбогдлоо!");