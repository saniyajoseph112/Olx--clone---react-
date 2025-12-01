import React, { useState } from "react";
import logo from "../../assets/logo.png";
import { login, signUp } from "../../firebase";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./Login.css"; // Import the CSS file
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [signState, setsignState] = useState("Sign In");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate()



  const user_auth = async (event) => {
    event.preventDefault();

    try {
      if(signState === "Sign In") {
        await login(email, password);
        navigate("/")
      } else {
        await signUp(name, email, password);
        navigate("/login")
      }
    } catch (error) {
      toast.error("An error occurred. Please try again.");
    }
  };

  return (
    <div className="login">
      <ToastContainer position="top-right" autoClose={3000} theme="dark" />
      <img src={logo} className="login-logo" alt="Logo" />
      <div className="login-form">
        <h1>{signState}</h1>
        <form onSubmit={user_auth}>
          {signState === "Sign Up" && (
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              type="text"
              placeholder="Your name"
              required
            />
          )}

          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="Email"
            required
          />

          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder="Password"
            required
          />

          <button type="submit">{signState}</button>
        </form>
        <div className="form-switch">
          {signState === "Sign In" ? (
            <p>
              New to Olx? <span onClick={() => setsignState("Sign Up")}>Sign Up now</span>
            </p>
          ) : (
            <p>
              Already have an account? <span onClick={() => setsignState("Sign In")}>Log In now</span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
