import React, { useEffect, useState } from "react";
import "./Additems.css";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import AdDetails from "../AddDetails/AdDetails";

const Additems = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);
    setLoading(false);

    // if (!storedUser) {
    //   toast.error("Login to Sell Product");
    //   navigate("/login");
    // }
  }, [navigate]);

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="post-ad-page">
      <h1 className="post-ad-title">POST YOUR AD</h1>
      <AdDetails />
    </div>
  );
};

export default Additems;
