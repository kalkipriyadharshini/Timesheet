import React, { useState, useEffect } from "react";
import InputBox from "../components/Inputbox";
import Button from "../components/Button";

function Loginform({ title }) {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  
  useEffect(() => {
    console.log("Email changed:", email);
  }, [email]);

  useEffect(() => {
    console.log("Password changed:", password);
  }, [password]);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login successfully!");
    console.log("Email:", email);
    console.log("Password:", password);
  };

  return (
    <div className="login-container">
      <img src="Apeiron1.webp" alt="logo" className="login-logo" />
      <h2 className="login-heading">{title}</h2>

      <form onSubmit={handleSubmit}>
        <InputBox type="text"placeholder="Email"value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <InputBox
          type="password"placeholder="Password"value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <div className="login-actions">
          <Button text="Login" />
          <a href="/forgot-password"className="forgot-link"style={{ textDecoration: "none" }}>
            Forgot password?
          </a>
        </div>
      </form>
    </div>
  );
}

export default Loginform;
