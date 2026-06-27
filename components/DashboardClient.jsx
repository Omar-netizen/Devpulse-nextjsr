"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ErrorBanner from "./shared/ErrorBanner";
import { useTheme } from "./ThemeProvider";
import OverviewPanel from "./panels/OverviewPanel";
import UsersPanel from "./panels/UsersPanel";
import PostsPanel from "./panels/PostsPanel";
import ProductivityPanel from "./panels/ProductivityPanel";
import TriviaPanel from "./panels/TriviaPanel";
import CountriesPanel from "./panels/CountriesPanel";
import ContactPanel from "./panels/ContactPanel";

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "users", label: "Users" },
  { id: "posts", label: "Posts" },
  { id: "productivity", label: "Productivity" },
  { id: "trivia", label: "Trivia" },
  { id: "countries", label: "Countries" },
  { id: "contact", label: "Contact" },
];

const contentContainer = {
  width: "100%",
  maxWidth: "1600px",
  margin: "0 auto",
  padding: "0 24px",
  boxSizing: "border-box",
};

export default function DashboardClient({ dashboardData, errors, loadTime }) {
  const [activeTab, setActiveTab] = useState("overview");
  const [refreshHovered, setRefreshHovered] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const dark = theme === "dark";

  async function handleRefresh() {
    setRefreshing(true);
    router.refresh();
    setTimeout(() => setRefreshing(false), 500);
  }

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

        <header
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "12px",
            marginBottom: "20px",
          }}
        >
          <div>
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
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <button
              onClick={toggleTheme}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "7.4px 18px",
                fontSize: "14px",
                justifyContent: "center",
                width: "110px",
                fontWeight: 600,
                color: "var(--text-primary)",
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "10px",
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
            >
              {dark ? "☀️ Light" : "🌙 Dark"}
            </button>

            <button
              onClick={handleRefresh}
              disabled={refreshing}
              onMouseEnter={() => setRefreshHovered(true)}
              onMouseLeave={() => setRefreshHovered(false)}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "10px 18px",
                fontSize: "14px",
                justifyContent: "center",
                width: "110px",
                fontWeight: 600,
                color: refreshHovered ? "#1d4ed8" : "#3b82f6",
                background: "var(--surface)",
                border: `1px solid ${refreshHovered ? "#93c5fd" : "var(--border)"}`,
                borderRadius: "10px",
                cursor: refreshing ? "wait" : "pointer",
                boxShadow: refreshHovered
                  ? "0 4px 12px rgba(59, 130, 246, 0.15)"
                  : "0 1px 3px rgba(0, 0, 0, 0.06)",
                transition: "all 0.2s ease",
                transform: refreshHovered ? "translateY(-1px)" : "none",
              }}
            >
              <span style={{ display: "inline-block", fontSize: "16px", lineHeight: 1 }}>↻</span>
              {refreshing ? "..." : "Refresh"}
            </button>
          </div>
        </header>

        <nav
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "6px",
            width: "100%",
            padding: "6px",
            background: "var(--nav-bg)",
            borderRadius: "12px",
            marginBottom: "20px",
            boxSizing: "border-box",
          }}
          aria-label="Dashboard sections"
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: "10px 18px",
                  fontSize: "14px",
                  fontWeight: isActive ? 600 : 500,
                  color: isActive ? "var(--text-primary)" : "var(--text-secondary)",
                  background: isActive ? "var(--bg)" : "transparent",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                  boxShadow: isActive
                    ? "0 1px 3px rgba(0, 0, 0, 0.08), 0 2px 8px rgba(0, 0, 0, 0.04)"
                    : "none",
                  transition: "all 0.2s ease",
                  whiteSpace: "nowrap",
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>

        <main style={{ width: "100%" }}>
          {activeTab === "overview" && (
            <OverviewPanel
              userStats={dashboardData.userStats}
              postStats={dashboardData.postStats}
              triviaStats={dashboardData.triviaStats}
              countryStats={dashboardData.countryStats}
            />
          )}
          {activeTab === "users" && <UsersPanel userStats={dashboardData.userStats} />}
          {activeTab === "posts" && <PostsPanel posts={dashboardData.posts} />}
          {activeTab === "productivity" && (
            <ProductivityPanel productivityStats={dashboardData.productivityStats} />
          )}
          {activeTab === "trivia" && <TriviaPanel triviaStats={dashboardData.triviaStats} />}
          {activeTab === "countries" && (
            <CountriesPanel countryStats={dashboardData.countryStats} />
          )}
          {activeTab === "contact" && <ContactPanel />}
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
