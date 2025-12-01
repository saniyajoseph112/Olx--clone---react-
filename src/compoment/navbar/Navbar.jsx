import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { logout } from "../../firebase"; // ✅ Fixed import
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import logo from "../../assets/olx-logo.jpg";
import search from "../../assets/search-button.jpg";
import "./Navbar.css";

const Navbar = () => {
  const navigate = useNavigate();
  
  


  const handleLogout = async () => {
    await logout();
    toast.success("Logged Out Successfully");
    localStorage.removeItem("email")
    localStorage.removeItem("name")
    navigate("/login");
  };

  const handleAdItem = () => {
    navigate("/add-item");
  };

  return (
    <div>
      <div className="navbar-left">
        <img src={logo} alt="OLX Logo" />

        <div className="location">
          <input className="black-border" type="text" placeholder="India" />
        </div>
      
        <div className="search">
          <input className="search-border" type="text" placeholder="Find Cars, Mobile Phones and more..." />
          <button className="btn" >
            <img src={search} alt="Search" />
          </button>
        </div>
        

        <div className="text">
       
          <h3>English</h3>
        </div>

        <div className="profile-container">
          <div className="dropdown">
            <h1 onClick={handleLogout} className="logout-btn">
              Logout
            </h1>
          </div>
        </div>

        <div className="sell">
          <div className="sell-btn">
            <p onClick={handleAdItem}>
              <i className="fa-solid fa-plus"></i> SELL
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
