
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// config
const firebaseConfig = {
  apiKey: "AIzaSyCFCSAhmG9TH85_BqRfZcawBbW-9T8lxoU",
  authDomain: "pokeguiacvmi.firebaseapp.com",
  projectId: "pokeguiacvmi",
  storageBucket: "pokeguiacvmi.firebasestorage.app",
  messagingSenderId: "498099221853",
  appId: "1:498099221853:web:15e3cc267dacb702dae4b4"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
