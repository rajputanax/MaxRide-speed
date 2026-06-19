import React, { useState } from "react";
import Form from "../components/Form";
import '../../index.css';

export default function ApplyToDrive() {
  const [formData, setFormData] = useState({
    rideId: "",
    acceptPrice: "",
    estimatedTime: "",
    message: "",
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
    console.log("Apply to Drive Data:", formData);
    alert("Application submitted successfully!");
    setFormData({
      rideId: "",
      acceptPrice: "",
      estimatedTime: "",
      message: "",
    });
  };

  const fields = [
    { name: "rideId", type: "text", label: "Ride ID", placeholder: "e.g., RIDE123456" },
    { name: "acceptPrice", type: "number", label: "Offer Price", placeholder: "Enter your price" },
    { name: "estimatedTime", type: "text", label: "Estimated Time (mins)", placeholder: "e.g., 5 mins" },
    { name: "message", type: "text", label: "Message to Passenger", placeholder: "Optional message" },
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
          title="Apply to Drive"
          fields={fields}
          onSubmit={handleSubmit}
          buttonText="Submit Application"
        >
          <div style={{ marginTop: "1.5rem", textAlign: "center", fontSize: "0.95rem" }}>
            <p style={{ color: "#8a8a93" }}>
              Review the ride details before submitting your application.
            </p>
          </div>
        </Form>
      </div>
    </div>
  );
}
