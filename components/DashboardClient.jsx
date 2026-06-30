'use client';

import { useEffect, useState, useRef } from "react";

import { fetchUsers } from "@/lib/fetchUsers";
import { fetchPosts } from "@/lib/fetchPosts";
import { fetchTodos } from "@/lib/fetchTodos";
import { fetchTrivia } from "@/lib/fetchTrivia";
import { fetchCountries } from "@/lib/fetchCountries";

import { getUserStats } from "@/modules/userStats";
import { getPostStats } from "@/modules/postStats";
import { getProductivityStats } from "@/modules/productivityStats";
import { triviaScorer } from "@/modules/triviaStats";
import { getCountryStats } from "@/modules/countryStats";
import { useAuth } from "@/context/AuthContext";
import { useTheme } from "@/context/ThemeContext";

import LoadingSpinner from "@/components/shared/LoadingSpinner";
import ErrorBanner from "@/components/shared/ErrorBanner";

import OverviewPanel from "@/components/panels/OverviewPanel";
import UsersPanel from "@/components/panels/UsersPanel";
import PostsPanel from "@/components/panels/PostsPanel";
import ProductivityPanel from "@/components/panels/ProductivityPanel";
import TriviaPanel from "@/components/panels/TriviaPanel";
import CountriesPanel from "@/components/panels/CountriesPanel";
import ContactPanel from "@/components/panels/ContactPanel";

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

export default function DevPulseDashboard() {
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState([]);
  const [dashboardData, setDashboardData] = useState(null);
  const [loadTime, setLoadTime] = useState(0);

  const [activeTab, setActiveTab] = useState("overview");
  const [refreshHovered, setRefreshHovered] = useState(false);
  const [logoutHovered, setLogoutHovered] = useState(false);

  const { logout, user } = useAuth();

  const { theme, toggleTheme } = useTheme();
  const dark = theme === "dark";

  const hasFetched = useRef(false);

  useEffect(() => {
    if (hasFetched.current) return;
    hasFetched.current = true;
    loadDashboard();
  }, []);

  async function loadDashboard() {
    const startTime = performance.now();

    try {
      setLoading(true);

      const results = await Promise.allSettled([
        fetchUsers(),
        fetchPosts(),
        fetchTodos(),
        fetchTrivia(),
        fetchCountries(),
      ]);

      const users =
        results[0].status === "fulfilled" ? results[0].value : [];
      const posts =
        results[1].status === "fulfilled" ? results[1].value : [];
      const todos =
        results[2].status === "fulfilled" ? results[2].value : [];
      const trivia =
        results[3].status === "fulfilled"
          ? results[3].value
          : { results: [] };
      const countries =
        results[4].status === "fulfilled" ? results[4].value : [];

      const newErrors = [];
      results.forEach((result) => {
        if (result.status === "rejected") {
          newErrors.push(result.reason?.message);
        }
      });

      setErrors(newErrors);

      setDashboardData({
        userStats: getUserStats(users),
        postStats: getPostStats(posts),
        productivityStats: getProductivityStats(todos),
        triviaStats: triviaScorer(trivia),
        countryStats: getCountryStats(countries),
      });
    } catch (error) {
      setErrors([error.message]);
    } finally {
      const endTime = performance.now();
      setLoadTime(((endTime - startTime) / 1000).toFixed(2));
      setLoading(false);
    }
  }

  if (loading) {
    return <LoadingSpinner />;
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
        {errors.length > 0 && (
          <ErrorBanner message={errors.join(", ")} />
        )}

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
            <p
              style={{
                margin: "4px 0 0",
                fontSize: "14px",
                color: "#64748b",
              }}
            >
              Real-time analytics across users, content, and regions
            </p>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            {user && (
              <span style={{ fontSize: "17px", color: "#64748b" }}>
                👋 {user.name}
              </span>
            )}

                        {/* NEW — theme toggle button */}
            <button
              onClick={toggleTheme}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "9.5px 18px",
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
              onClick={loadDashboard}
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
                cursor: "pointer",
                boxShadow: refreshHovered
                  ? "0 4px 12px rgba(59, 130, 246, 0.15)"
                  : "0 1px 3px rgba(0, 0, 0, 0.06)",
                transition: "all 0.2s ease",
                transform: refreshHovered ? "translateY(-1px)" : "none",
              }}
            >
              <span style={{ display: "inline-block", fontSize: "16px", lineHeight: 1 }}>
                ↻
              </span>
              Refresh
            </button>

            <button
              onClick={logout}
              onMouseEnter={() => setLogoutHovered(true)}
              onMouseLeave={() => setLogoutHovered(false)}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "10px 18px",
                fontSize: "14px",
                justifyContent: "center",
  width: "110px",
                fontWeight: 600,
                color: "#ffffff",
                background: logoutHovered ? "#dc2626" : "#ef4444",
                border: "none",
                borderRadius: "10px",
                cursor: "pointer",
                boxShadow: logoutHovered
                  ? "0 4px 12px rgba(239, 68, 68, 0.3)"
                  : "0 1px 3px rgba(0, 0, 0, 0.06)",
                transition: "all 0.2s ease",
                transform: logoutHovered ? "translateY(-1px)" : "none",
              }}
            >
              Logout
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
              userStats={dashboardData?.userStats}
              postStats={dashboardData?.postStats}
              triviaStats={dashboardData?.triviaStats}
              countryStats={dashboardData?.countryStats}
            />
          )}
          {activeTab === "users" && (
            <UsersPanel userStats={dashboardData?.userStats} />
          )}
          {activeTab === "posts" && (
            <PostsPanel/>
          )}
          {activeTab === "productivity" && (
            <ProductivityPanel
              productivityStats={dashboardData?.productivityStats}
            />
          )}
          {activeTab === "trivia" && (
            <TriviaPanel triviaStats={dashboardData?.triviaStats} />
          )}
          {activeTab === "countries" && (
            <CountriesPanel countryStats={dashboardData?.countryStats} />
          )}
          {activeTab === "contact" && (
            <ContactPanel />
          )}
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