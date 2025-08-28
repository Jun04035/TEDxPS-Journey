import React from "react";

export default function LandingPage({ onStart }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        textAlign: "center",
        padding: "20px",
        backgroundSize: "cover",
        backgroundPosition: "center",
        color: "#0d0d0d",
      }}
    >
      <h1 style={{ fontSize: "3rem", marginBottom: "20px" }}>
        Every Great Adventure Begins with Preparation…
      </h1>
      <p
        style={{ fontSize: "1.2rem", maxWidth: "600px", marginBottom: "40px" }}
      >
        Venturing into the unknown is thrilling—but dangerous if you’re
        unprepared. At <strong>Camp Kame House</strong>, Master Shifu will guide
        you through training. Discover your inner strengths and build the grit
        needed to face the journey ahead.
      </p>
      <button
        onClick={onStart}
        style={{
          padding: "15px 30px",
          fontSize: "1.2rem",
          fontWeight: "bold",
          color: "#fff",
          backgroundColor: "#ff9800",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer",
        }}
      >
        Enter the Camp & Begin Training
      </button>
    </div>
  );
}
