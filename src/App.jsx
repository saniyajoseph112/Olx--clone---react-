import React, { useEffect } from "react";
import Home from "./pages/home/Home.jsx";
import { Routes, Route, useNavigate } from "react-router-dom";
import Login from "./compoment/login/Login.jsx"; // ✅ Fixed import
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase.jsx";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Additems from "./compoment/Additems/Additems.jsx"; 
import ItemDetail from "./compoment/ItemDetail/ItemDetail.jsx";


function App() {
  const navigate = useNavigate();

  useEffect(() => {
    onAuthStateChanged(auth, async (user) => {
      if (user) {
        console.log("Logged In ");
      } else {
        console.log("Logged Out");
        if (window.location.pathname !== "/login") {
          navigate("/login");
        }
      }
    });
  }, [navigate]);

  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} theme="dark" />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/detail-page/:id" element={<ItemDetail />} />
        <Route path="/login" element={<Login />} />
        <Route path="/add-item" element={<Additems />} />
      </Routes>
    </>
  );
}

export default App;
