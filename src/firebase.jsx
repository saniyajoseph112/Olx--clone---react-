import { initializeApp } from "firebase/app";
import { 
  createUserWithEmailAndPassword, 
  getAuth, 
  signInWithEmailAndPassword, 
  signOut 
} from "firebase/auth";
import { 
  addDoc, 
  collection, 
  getFirestore,
  getDocs,
  doc,
  getDoc 
} from "firebase/firestore";
import { toast } from "react-toastify";

const firebaseConfig = {
  apiKey: "AIzaSyDMkYYE16EDUlD0NHuJjzbwFBo5oDZEHYM",
  authDomain: "olx-clone-eb553.firebaseapp.com",
  projectId: "olx-clone-eb553",
  storageBucket: "olx-clone-eb553.firebasestorage.app",
  messagingSenderId: "309530834666",
  appId: "1:309530834666:web:efe9cac7f87fee65e44993"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// ---------------- SIGN UP ----------------
const signUp = async (name, email, password) => {

  try {
    const res = await createUserWithEmailAndPassword(auth, email, password);
    const user = res.user;

    // Save additional data to Firestore
    await addDoc(collection(db, "user"), {
      uid: user.uid,
      name: name,
      email: email,
      authProvider: "local",
    });

    toast.success("Sign-up successful!");
  } catch (error) {
    console.log(error);
    toast.error(error.code.split("/")[1].replace(/-/g, " "));
  }
};

// ---------------- LOGIN ----------------
const login = async (email, password) => {
  try {
    await signInWithEmailAndPassword(auth, email, password);
    toast.success("Login successful!");
  } catch (error) {
    console.log(error);
    toast.error(error.code.split("/")[1].replace(/-/g, " "));
  }
};

// ---------------- LOGOUT ----------------
const logout = async () => {
  await signOut(auth);
  toast.info("Logged out successfully!");
};

// ---------------- ADD POST ----------------
const addDataToCollection = async (data) => {
  try {
    const docRef = await addDoc(collection(db, "posts"), data);
    console.log("Document written with ID:", docRef.id);
  } catch (error) {
    console.error("Error adding document:", error);
  }
};

// ---------------- GET ALL POSTS ----------------
const getAdsFromCollection = async () => {
  const adsCollection = collection(db, "posts");
  const snapshot = await getDocs(adsCollection);
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data(),
  }));
};

// ---------------- GET ONE POST BY ID ----------------
const getAdById = async (id) => {
  try {
    const docRef = doc(db, "posts", id);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() };
    } else {
      console.log("No such document!");
      return null;
    }
  } catch (error) {
    console.error("Error fetching document:", error);
    throw error;
  }
};

export { 
  auth, 
  db, 
  login, 
  signUp, 
  logout, 
  addDataToCollection,
  getAdsFromCollection,
  getAdById 
};
