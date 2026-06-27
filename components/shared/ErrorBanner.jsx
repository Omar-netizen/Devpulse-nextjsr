export default function ErrorBanner({ message }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: "12px",
        background: "#fef2f2",
        border: "1px solid #fecaca",
        borderRadius: "10px",
        padding: "14px 16px",
        marginBottom: "20px",
        textAlign: "left",
      }}
      role="alert"
    >
      <span
        style={{
          flexShrink: 0,
          width: "22px",
          height: "22px",
          borderRadius: "50%",
          background: "#fee2e2",
          color: "#dc2626",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "14px",
          fontWeight: 700,
        }}
      >
        !
      </span>

      <div>
        <p
          style={{
            margin: 0,
            fontSize: "13px",
            fontWeight: 600,
            color: "#991b1b",
            textTransform: "uppercase",
            letterSpacing: "0.04em",
          }}
        >
          Partial load error
        </p>
        <p
          style={{
            margin: "4px 0 0",
            fontSize: "14px",
            color: "#b91c1c",
            lineHeight: 1.5,
          }}
        >
          {message}
        </p>
      </div>
    </div>
  );
}
