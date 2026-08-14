import ReactNativeAsyncStorage from "@react-native-async-storage/async-storage";
import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDkApi-WnO5dEub0ZK8p8kwSsKnNcmBx98",
  authDomain: "ev-charging-app-484d2.firebaseapp.com",
  projectId: "ev-charging-app-484d2",
  storageBucket: "ev-charging-app-484d2.appspot.com",
  messagingSenderId: "108034746815",
  appId: "1:108034746815:web:9c5bd9f64b0fa76a53190a",
};

export const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage),
});

export const db = getFirestore(app);
