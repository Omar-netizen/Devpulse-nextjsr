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
import ThemeToggle from "@/components/shared/ThemeToggle";

import LoadingSpinner from "@/components/shared/LoadingSpinner";
import ErrorBanner from "@/components/shared/ErrorBanner";

import OverviewPanel from "@/components/panels/OverviewPanel";
import UsersPanel from "@/components/panels/UsersPanel";
import PostsPanel from "@/components/panels/PostsPanel";
import ProductivityPanel from "@/components/panels/ProductivityPanel";
import TriviaPanel from "@/components/panels/TriviaPanel";
import CountriesPanel from "@/components/panels/CountriesPanel";
import ContactPanel from "@/components/panels/ContactPanel";

import { DashboardDataPayload } from "@/lib/loadDashboardData";

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "users", label: "Users" },
  { id: "posts", label: "Posts" },
  { id: "productivity", label: "Productivity" },
  { id: "trivia", label: "Trivia" },
  { id: "countries", label: "Countries" },
  { id: "contact", label: "Contact" },
];

export default function DevPulseDashboard(props: any) {
  const [loading, setLoading] = useState<boolean>(true);
  const [errors, setErrors] = useState<string[]>([]);
  const [dashboardData, setDashboardData] = useState<DashboardDataPayload["dashboardData"] | null>(null);
  const [loadTime, setLoadTime] = useState<string>("0");

  const [activeTab, setActiveTab] = useState<string>("overview");

  const { logout, user } = useAuth();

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

      const newErrors: string[] = [];
      results.forEach((result) => {
        if (result.status === "rejected") {
          newErrors.push(result.reason?.message || "Unknown error");
        }
      });

      setErrors(newErrors);

      setDashboardData({
        users,
        posts,
        todos,
        userStats: getUserStats(users),
        postStats: getPostStats(posts),
        productivityStats: getProductivityStats(todos),
        triviaStats: triviaScorer(trivia),
        countryStats: getCountryStats(countries),
      });
    } catch (error: any) {
      setErrors([error.message || "Unknown error"]);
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
    <div className="min-h-screen w-full bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-sans py-5 text-left">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {errors.length > 0 && (
          <ErrorBanner message={errors.join(", ")} />
        )}

        <header className="flex flex-col md:flex-row justify-between items-start md:items-center flex-wrap gap-4 mb-5">
          <div>
            <h1 className="m-0 text-3xl font-bold text-slate-900 dark:text-white tracking-tight leading-tight">
              DevPulse Dashboard
            </h1>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Real-time analytics across users, content, and regions
            </p>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
            {user && (
              <span className="text-base sm:text-lg text-slate-500 dark:text-slate-400 mr-2">
                👋 {user.name}
              </span>
            )}

            <ThemeToggle />

            <button
              onClick={loadDashboard}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm w-[110px] font-semibold text-sky-500 hover:text-sky-700 dark:text-sky-400 dark:hover:text-sky-300 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-sky-300 dark:hover:border-sky-700 rounded-lg cursor-pointer shadow-sm hover:shadow-md hover:-translate-y-[1px] transition-all"
            >
              <span className="inline-block text-base leading-none">↻</span>
              Refresh
            </button>

            <button
              onClick={logout}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm w-[110px] font-semibold text-white bg-red-500 hover:bg-red-600 border-none rounded-lg cursor-pointer shadow-sm hover:shadow-md hover:shadow-red-500/30 hover:-translate-y-[1px] transition-all"
            >
              Logout
            </button>
          </div>
        </header>

        <nav
          className="flex flex-wrap gap-2 w-full p-2 bg-slate-200 dark:bg-slate-800 rounded-xl mb-5 overflow-x-auto whitespace-nowrap scrollbar-hide"
          aria-label="Dashboard sections"
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
               <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2.5 text-sm rounded-lg cursor-pointer transition-all ${
                  isActive
                    ? 'font-semibold text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-900 shadow-sm'
                    : 'font-medium text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-300/50 dark:hover:bg-slate-700/50 bg-transparent'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>

        <main className="w-full">
          {dashboardData && (
            <>
              {activeTab === "overview" && (
                <OverviewPanel
                  userStats={dashboardData.userStats}
                  postStats={dashboardData.postStats}
                  triviaStats={dashboardData.triviaStats}
                  countryStats={dashboardData.countryStats}
                />
              )}
              {activeTab === "users" && (
                <UsersPanel userStats={dashboardData.userStats} />
              )}
              {activeTab === "posts" && (
                <PostsPanel/>
              )}
              {activeTab === "productivity" && (
                <ProductivityPanel
                  productivityStats={dashboardData.productivityStats}
                />
              )}
              {activeTab === "trivia" && (
                <TriviaPanel triviaStats={dashboardData.triviaStats} />
              )}
              {activeTab === "countries" && (
                <CountriesPanel countryStats={dashboardData.countryStats} />
              )}
              {activeTab === "contact" && (
                <ContactPanel />
              )}
            </>
          )}
        </main>

        <footer className="mt-8 px-5 py-3.5 text-center bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 shadow-sm">
          <p className="m-0 text-sm text-slate-500 dark:text-slate-400">
            Dashboard loaded in{" "}
            <span className="font-semibold text-sky-500 tabular-nums">
              {loadTime}s
            </span>
          </p>
        </footer>
      </div>
    </div>
  );
}