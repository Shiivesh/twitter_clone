import { getApp, getApps, initializeApp } from "firebase/app";
import { getFirestore } from "@firebase/firestore";
import { getStorage } from "@firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyAgDoso4djZx726sRmTcaMiDf-vSXNevBw",
  authDomain: "twitter-clone-2ace2.firebaseapp.com",
  projectId: "twitter-clone-2ace2",
  storageBucket: "twitter-clone-2ace2.firebasestorage.app",
  messagingSenderId: "805293075530",
  appId: "1:805293075530:web:51bc6546b6d44507bb4ab3"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore();
const storage = getStorage();

export default app;
export { db, storage};