import React, { useState } from "react";
import Form from "../components/Form";
import '../../index.css';

export default function RequestForARide() {
  const [formData, setFormData] = useState({
    pickupLocation: "",
    dropoffLocation: "",
    rideType: "",
    passengerCount: "",
    specialRequests: "",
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
    console.log("Ride Request Data:", formData);
    alert("Ride request submitted! Drivers will respond shortly.");
    setFormData({
      pickupLocation: "",
      dropoffLocation: "",
      rideType: "",
      passengerCount: "",
      specialRequests: "",
    });
  };

  const fields = [
    { name: "pickupLocation", type: "text", label: "Pickup Location", placeholder: "e.g., Times Square, NYC" },
    { name: "dropoffLocation", type: "text", label: "Dropoff Location", placeholder: "e.g., Central Park, NYC" },
    { name: "rideType", type: "text", label: "Ride Type", placeholder: "e.g., Sedan, XL, Premium" },
    { name: "passengerCount", type: "number", label: "Number of Passengers", placeholder: "1-6" },
    { name: "specialRequests", type: "text", label: "Special Requests", placeholder: "e.g., Quiet ride, AC required" },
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
          title="Request a Ride"
          fields={fields}
          onSubmit={handleSubmit}
          buttonText="Request Ride"
        >
          <div style={{ marginTop: "1.5rem", textAlign: "center", fontSize: "0.95rem" }}>
            <p style={{ color: "#8a8a93" }}>
              Available drivers will see your request and respond with their offers.
            </p>
          </div>
        </Form>
      </div>
    </div>
  );
}
