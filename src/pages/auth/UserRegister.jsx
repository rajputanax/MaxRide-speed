import React, { useState } from "react";
import Form from "../components/Form";
import { Link } from "react-router-dom";
import '../../index.css';

export default function UserRegister() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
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
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    console.log("User Register Data:", formData);
    alert("User registered successfully!");
    setFormData({
      name: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
    });
  };

  const fields = [
    { name: "name", type: "text", label: "Full Name", placeholder: "John Doe" },
    { name: "email", type: "email", label: "Email", placeholder: "john@example.com" },
    { name: "phone", type: "tel", label: "Phone Number", placeholder: "+1 (555) 123-4567" },
    { name: "password", type: "password", label: "Password", placeholder: "Enter password" },
    { name: "confirmPassword", type: "password", label: "Confirm Password", placeholder: "Re-enter password" },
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
          title="User Register"
          fields={fields}
          onSubmit={handleSubmit}
          buttonText="Register"
        >
          <div style={{ marginTop: "1.5rem", textAlign: "center" }}>
            <p style={{ fontSize: "0.95rem", color: "#8a8a93" }}>
              Already have an account?{" "}
              <Link to="/user/login" style={{ color: "#00ffaa", fontWeight: "600", textDecoration: "none" }}>
                Login here
              </Link>
            </p>
          </div>
        </Form>
      </div>
    </div>
  );
}
