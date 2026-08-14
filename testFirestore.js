// testFirestore.js
import { initializeApp } from "firebase/app";
import { getFirestore, collection, getDocs } from "firebase/firestore";

const firebaseConfig = {
  apiKey:"AIzaSyDkApi-WnO5dEub0ZK8p8kwSsKnNcmBx98",
  authDomain: "ev-charging-app-484d2.firebaseapp.com",
  projectId: "ev-charging-app-484d2",
  storageBucket: "ev-charging-app-484d2.firebasestorage.app",
  messagingSenderId: "108034746815",
  appId: "1:108034746815:web:9c5bd9f64b0fa76a53190a_ID"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function testFirestore() {
  try {
    const querySnapshot = await getDocs(collection(db, "test"));
    console.log("✅ Firestore connection successful!");
    querySnapshot.forEach((doc) => {
      console.log(doc.id, "=>", doc.data());
    });
  } catch (error) {
    console.error("❌ Firestore test failed:", error);
  }
}

testFirestore();
