// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  getAuth,
  signOut,
} from "firebase/auth";
import { addDoc, collection, getFirestore } from "firebase/firestore";
import { toast } from "react-toastify";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBj2FGZdGSqay4GeGzY2vSy5Kq_i8SA1XI",
  authDomain: "netflix-clone-fa895.firebaseapp.com",
  projectId: "netflix-clone-fa895",
  storageBucket: "netflix-clone-fa895.firebasestorage.app",
  messagingSenderId: "690206983589",
  appId: "1:690206983589:web:fae69c68ae06c1ac00d44c",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const signup = async (name, email, password) => {
  try {
    const res = await createUserWithEmailAndPassword(auth, email, password);
    const user = res.user;
    await addDoc(collection(db, "user"), {
      uid: user.uid,
      name,
      authProvider: "local",
      email,
    });
  } catch (error) {
    console.log(error);
    toast.error(error.code.split("/")[1].split("-").join(" ")); //.split("/"[1]).split("-").join(" ")
  }
};

const login = async (email, password) => {
  try {
    await signInWithEmailAndPassword(auth, email, password);
  } catch (error) {
    console.log(error);
    toast.error(error.code.split("/")[1].split("-").join(" "));
    //  toast.error(error.code.split('/'[1]).split('-').join(" "));
  }
};

const logout = () => {
  signOut(auth);
};
export { auth, db, login, logout, signup };
