import React, { useState } from "react";
import Form from "../components/Form";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../../services/api";
import '../../index.css';

export default function UserLogin() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const data = await loginUser({ email: formData.email, password: formData.password });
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
          formData={formData}
          onChange={handleChange}
          onSubmit={handleSubmit}
          buttonText={loading ? "Logging in..." : "Login"}
          disabled={loading}
        >
          {error && (
            <p style={{ color: "#ff4d6d", background: "rgba(255,77,109,0.1)", border: "1px solid rgba(255,77,109,0.3)", borderRadius: "8px", padding: "0.75rem 1rem", marginBottom: "0.5rem", fontSize: "0.9rem", textAlign: "center" }}>
              {error}
            </p>
          )}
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

