// testReadStations.js
import { db } from "./firebaseConfig.js";
import { collection, getDocs } from "firebase/firestore";

async function test() {
  try {
    const snapshot = await getDocs(collection(db, "stations"));
    snapshot.forEach((doc) => {
      console.log(doc.id, "=>", doc.data());
    });
  } catch (err) {
    console.error("❌ Error reading:", err);
  }
}

test();
