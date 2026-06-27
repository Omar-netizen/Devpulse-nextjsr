"use client";

import { useState } from "react";

const cardBase = {
  background: "var(--surface)",
  borderRadius: "12px",
  padding: "20px 24px",
  boxShadow: "0 1px 3px rgba(0, 0, 0, 0.06), 0 4px 12px rgba(0, 0, 0, 0.04)",
  border: "1px solid var(--border)",
  transition: "box-shadow 0.2s ease, transform 0.2s ease",
  cursor: "default",
};

const cardHover = {
  boxShadow: "0 4px 6px rgba(0, 0, 0, 0.07), 0 10px 24px rgba(0, 0, 0, 0.08)",
  transform: "translateY(-2px)",
};

export default function StatCard({ title, value, icon: Icon }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      style={{
        ...cardBase,
        ...(hovered ? cardHover : {}),
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {Icon && (
        <div style={{ marginBottom: "12px", color: "#3b82f6" }}>
          <Icon size={22} />
        </div>
      )}

      <h3
        style={{
          margin: 0,
          fontSize: "13px",
          fontWeight: 500,
          color: "var(--text-secondary)",
          letterSpacing: "0.02em",
          textTransform: "uppercase",
        }}
      >
        {title}
      </h3>

      <p
        style={{
          margin: "10px 0 0",
          fontSize: "32px",
          fontWeight: 700,
          color: "var(--text-primary)",
          lineHeight: 1.1,
          letterSpacing: "-0.02em",
        }}
      >
        {value}
      </p>
    </div>
  );
}
