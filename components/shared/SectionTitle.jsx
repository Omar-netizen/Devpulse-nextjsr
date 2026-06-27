export default function SectionTitle({ title }) {
  return (
    <div style={{ marginBottom: "16px" }}>
      <h2
        style={{
          margin: 0,
          fontSize: "22px",
          fontWeight: 600,
          color: "var(--text-primary)",
          letterSpacing: "-0.02em",
          lineHeight: 1.3,
        }}
      >
        {title}
      </h2>
      <div
        style={{
          width: "40px",
          height: "3px",
          background: "linear-gradient(90deg, #3b82f6, #6366f1)",
          borderRadius: "2px",
          marginTop: "8px",
        }}
      />
    </div>
  );
}
