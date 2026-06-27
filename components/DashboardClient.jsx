"use client";

import ErrorBanner from "./shared/ErrorBanner";
import OverviewPanel from "./panels/OverviewPanel";

const contentContainer = {
  width: "100%",
  maxWidth: "1600px",
  margin: "0 auto",
  padding: "0 24px",
  boxSizing: "border-box",
};

export default function DashboardClient({ dashboardData, errors, loadTime }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        background: "var(--bg)",
        color: "var(--text-primary)",
        fontFamily: "system-ui, 'Segoe UI', Roboto, sans-serif",
        padding: "20px 0 28px",
        boxSizing: "border-box",
        textAlign: "left",
      }}
    >
      <div style={contentContainer}>
        {errors.length > 0 && <ErrorBanner message={errors.join(", ")} />}

        <header style={{ marginBottom: "20px" }}>
          <h1
            style={{
              margin: 0,
              fontSize: "28px",
              fontWeight: 700,
              color: "var(--text-primary)",
              letterSpacing: "-0.03em",
              lineHeight: 1.2,
            }}
          >
            DevPulse Dashboard
          </h1>
          <p style={{ margin: "4px 0 0", fontSize: "14px", color: "#64748b" }}>
            Real-time analytics across users, content, and regions
          </p>
        </header>

        <main style={{ width: "100%" }}>
          <OverviewPanel
            userStats={dashboardData.userStats}
            postStats={dashboardData.postStats}
            triviaStats={dashboardData.triviaStats}
            countryStats={dashboardData.countryStats}
          />
        </main>

        <footer
          style={{
            marginTop: "32px",
            padding: "14px 20px",
            textAlign: "center",
            background: "var(--surface)",
            borderRadius: "10px",
            border: "1px solid var(--border)",
            boxShadow: "0 1px 3px rgba(0, 0, 0, 0.04)",
          }}
        >
          <p style={{ margin: 0, fontSize: "13px", color: "var(--text-secondary)" }}>
            Dashboard loaded in{" "}
            <span
              style={{
                fontWeight: 600,
                color: "#3b82f6",
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {loadTime}s
            </span>
          </p>
        </footer>
      </div>
    </div>
  );
}
