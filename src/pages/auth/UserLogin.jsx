import React, { useState } from "react";
import Form from "../components/Form";
import { Link } from "react-router-dom";
import '../../index.css';

export default function UserLogin() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("User Login Data:", formData);
    alert("Logged in successfully!");
    setFormData({
      email: "",
      password: "",
    });
  };

  const fields = [
    { name: "email", type: "email", label: "Email", placeholder: "john@example.com" },
    { name: "password", type: "password", label: "Password", placeholder: "Enter password" },
  ];

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }}>
      {/* Background Orbs */}
      <div className="orb orb-1"></div>
      <div className="orb orb-2"></div>

      <div style={{
        position: "relative",
        background: "rgba(20, 20, 25, 0.8)",
        border: "1px solid rgba(255, 255, 255, 0.05)",
        borderTop: "1px solid rgba(255,255,255,0.15)",
        borderLeft: "1px solid rgba(255,255,255,0.15)",
        borderRadius: "32px",
        padding: "3rem",
        width: "100%",
        maxWidth: "450px",
        backdropFilter: "blur(30px)",
        WebkitBackdropFilter: "blur(30px)",
        boxShadow: "0 30px 60px rgba(0,0,0,0.6)",
        zIndex: 1
      }}>
        <Form
          title="User Login"
          fields={fields}
          onSubmit={handleSubmit}
          buttonText="Login"
        >
          <div style={{ marginTop: "1.5rem", textAlign: "center", fontSize: "0.95rem" }}>
            <p style={{ color: "#8a8a93" }}>
              Don't have an account?{" "}
              <Link to="/user/register" style={{ color: "#00ffaa", fontWeight: "600", textDecoration: "none" }}>
                Register here
              </Link>
            </p>
            <p style={{ marginTop: "1rem" }}>
              <a href="#" style={{ color: "#00ffaa", textDecoration: "none" }}>
                Forgot password?
              </a>
            </p>
          </div>
        </Form>
      </div>
    </div>
  );
}

