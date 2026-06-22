import React, { useState } from "react";
import Form from "../components/Form";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../../services/api";
import '../../index.css';

export default function UserRegister() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", password: "", confirmPassword: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match!");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const data = await registerUser({ name: formData.name, email: formData.email, password: formData.password });
      localStorage.setItem("token", data.token);
      localStorage.setItem("userInfo", JSON.stringify({ _id: data._id, name: data.name, email: data.email, role: "user" }));
      navigate("/user/request-ride");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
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
          formData={formData}
          onChange={handleChange}
          onSubmit={handleSubmit}
          buttonText={loading ? "Registering..." : "Register"}
          disabled={loading}
        >
          {error && (
            <p style={{ color: "#ff4d6d", background: "rgba(255,77,109,0.1)", border: "1px solid rgba(255,77,109,0.3)", borderRadius: "8px", padding: "0.75rem 1rem", marginBottom: "0.5rem", fontSize: "0.9rem", textAlign: "center" }}>
              {error}
            </p>
          )}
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
