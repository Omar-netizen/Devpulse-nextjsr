export default function LoadingSpinner() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "var(--bg)",
        fontFamily: "system-ui, 'Segoe UI', Roboto, sans-serif",
        gap: "24px",
      }}
    >
      <style>
        {`
          @keyframes devpulse-spin {
            to { transform: rotate(360deg); }
          }
          @keyframes devpulse-pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.5; }
          }
        `}
      </style>

      <div
        style={{
          width: "48px",
          height: "48px",
          border: "3px solid var(--border)",
          borderTopColor: "#3b82f6",
          borderRadius: "50%",
          animation: "devpulse-spin 0.8s linear infinite",
        }}
      />

      <div style={{ textAlign: "center" }}>
        <p
          style={{
            margin: 0,
            fontSize: "18px",
            fontWeight: 600,
            color: "var(--text-primary)",
            letterSpacing: "-0.01em",
          }}
        >
          Loading DevPulse Dashboard
        </p>
        <p
          style={{
            margin: "8px 0 0",
            fontSize: "14px",
            color: "var(--text-secondary)",
            animation: "devpulse-pulse 1.5s ease-in-out infinite",
          }}
        >
          Fetching analytics data…
        </p>
      </div>
    </div>
  );
}
