import { initializeApp } from "firebase/app";
import { getDatabase, ref, get, remove, set, push, update } from "firebase/database";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyBhUYx6Hk929lE7Iuk4F1PgM7QbskW8v_s",
  authDomain: "tune-space-5375e.firebaseapp.com",
  databaseURL: "https://tune-space-5375e-default-rtdb.firebaseio.com",
  projectId: "tune-space-5375e",
  storageBucket: "tune-space-5375e.appspot.com",
  messagingSenderId: "108084213545",
  appId: "1:108084213545:web:19d36f6438b0aac306e938",
  measurementId: "G-ZQY5WMQ1H1"
};

const app = initializeApp(firebaseConfig);
const analytics = typeof window !== "undefined" ? getAnalytics(app) : null;
const database = getDatabase(app);

const refConfig = (path) => ref(database, path);

export { app, analytics, database, refConfig, get, set, remove, push, update };
