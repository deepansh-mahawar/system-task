"use client";

import { useState } from "react";

export const ToggleBtn = () => {
  const [view, setView] = useState("list");
  return (
    <div
      style={{
        display: "flex",
        gap: "10px",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <button
        onClick={() => setView("list")}
        style={{
          padding: "10px 20px",
          cursor: "pointer",
          background: view === "list" ? "#0070f3" : "#e5e5e5",
          color: view === "list" ? "white" : "black",
          border: "none",
          borderRadius: "6px",
        }}
      >
        List View
      </button>
      <button
        onClick={() => setView("grid")}
        style={{
          padding: "10px 20px",
          cursor: "pointer",
          background: view === "grid" ? "#0070f3" : "#e5e5e5",
          color: view === "grid" ? "white" : "black",
          border: "none",
          borderRadius: "6px",
        }}
      >
        Grid View
      </button>
    </div>
  );
};
