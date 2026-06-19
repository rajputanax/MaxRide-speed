import React from "react";

const Form = ({
  title,
  fields,
  onSubmit,
  buttonText,
  children
}) => {
  return (
    <form
      onSubmit={onSubmit}
      style={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        gap: "1.2rem"
      }}
    >
      <h2 style={{
        fontSize: "2rem",
        fontWeight: "800",
        color: "#ffffff",
        marginBottom: "0.5rem",
        letterSpacing: "-0.5px"
      }}>
        {title}
      </h2>

      {fields.map((field) => (
        <div key={field.name}>
          <label style={{
            display: "block",
            marginBottom: "0.5rem",
            color: "#ffffff",
            fontWeight: "600",
            fontSize: "0.95rem"
          }}>
            {field.label}
          </label>

          <input
            type={field.type}
            name={field.name}
            placeholder={field.placeholder}
            style={{
              border: "1px solid rgba(255, 255, 255, 0.1)",
              padding: "0.75rem 1rem",
              borderRadius: "12px",
              width: "100%",
              backgroundColor: "rgba(0, 0, 0, 0.3)",
              color: "#ffffff",
              fontSize: "1rem",
              fontFamily: "'Outfit', sans-serif",
              transition: "all 0.3s ease",
              outline: "none"
            }}
            onFocus={(e) => {
              e.target.style.backgroundColor = "rgba(0, 0, 0, 0.5)";
              e.target.style.borderColor = "rgba(0, 255, 170, 0.5)";
              e.target.style.boxShadow = "0 0 15px rgba(0, 255, 170, 0.1)";
            }}
            onBlur={(e) => {
              e.target.style.backgroundColor = "rgba(0, 0, 0, 0.3)";
              e.target.style.borderColor = "rgba(255, 255, 255, 0.1)";
              e.target.style.boxShadow = "none";
            }}
          />
        </div>
      ))}

      {children}

      <button
        type="submit"
        style={{
          background: "linear-gradient(90deg, #00ffaa, #0088ff)",
          color: "#000000",
          padding: "1rem",
          borderRadius: "12px",
          border: "none",
          fontWeight: "800",
          fontSize: "1.05rem",
          cursor: "pointer",
          transition: "all 0.3s ease",
          marginTop: "0.5rem"
        }}
        onMouseEnter={(e) => {
          e.target.style.transform = "translateY(-2px)";
          e.target.style.boxShadow = "0 10px 25px rgba(0, 255, 170, 0.3)";
        }}
        onMouseLeave={(e) => {
          e.target.style.transform = "translateY(0)";
          e.target.style.boxShadow = "none";
        }}
      >
        {buttonText}
      </button>
    </form>
  );
};

export default Form;