import { initializeApp } from "firebase/app";
// import { getFirestore } from "firebase/firestore";
// import { getStorage } from "firebase/storage";

import { getDatabase } from "firebase/database";


const firebaseConfig = {
  apiKey: "AIzaSyBK2bZC4pkq688zrdOO1_vHTmmf9xwJ07s",
  authDomain: "testdatabase-a383d.firebaseapp.com",
  databaseURL: "https://testdatabase-a383d-default-rtdb.firebaseio.com",
  projectId: "testdatabase-a383d",
  storageBucket: "testdatabase-a383d.firebasestorage.app",
  messagingSenderId: "320886846937",
  appId: "1:320886846937:web:f88addce6670ac9c9b15c8"
};

//humare pass hota h ek realtime database ======== getDatabase
//or ek humare pass hota h firestore =========== getFirestore


// Initialize Firebase
const app = initializeApp(firebaseConfig);
 const db = getDatabase(app);
// export const db = getFirestore(app);



//ya jb image upload krni ho us k liya hota h

// export const storage = getStorage();

export default db;