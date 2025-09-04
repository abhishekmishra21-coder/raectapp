import React from "react";
import { useNavigate } from "react-router-dom";
import "./Welcome.css";
function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="welcome-container ">
      {/* Numbers */}
      <div className="circle-container">
        <div className="circle">1</div>
        <div className="circle">2</div>
        <div className="circle">3</div>
        <div className="circle">4</div>
      </div>

      {/* Text */}
      <h2>Welcome to PopX</h2>
      <p>Create your account to explore features, and connect seamlessly</p>

      {/* Buttons */}
      <button className="btn" onClick={() => navigate("/signup")}>
        Create Account
      </button>
      <p className="login-text">
        Already Registered?{" "}
        <span onClick={() => navigate("/login")}>Login</span>
      </p>
    </div>
  );
}

export default Welcome;
