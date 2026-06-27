"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

import SectionTitle from "../shared/SectionTitle";
import StatCard from "../shared/StatCard";
import { TrendingUp, TrendingDown, Users } from "lucide-react";

const chartCard = {
  width: "100%",
  background: "var(--surface)",
  borderRadius: "12px",
  padding: "20px",
  border: "1px solid var(--border)",
  boxShadow: "0 1px 3px rgba(0,0,0,0.06), 0 4px 12px rgba(0,0,0,0.04)",
  boxSizing: "border-box",
};

const statGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
  gap: "16px",
  width: "100%",
  marginBottom: "16px",
};

const getColor = (value) => {
  if (value >= 80) return "#22c55e";
  if (value >= 50) return "#f59e0b";
  return "#ef4444";
};

export default function ProductivityPanel({ productivityStats }) {
  const ranked = productivityStats ?? [];
  const chartData = ranked.slice(0, 10);

  const avgRate = ranked.length
    ? Math.round(ranked.reduce((sum, u) => sum + u.percentage, 0) / ranked.length)
    : 0;

  const highPerformers = ranked.filter((u) => u.percentage >= 80).length;
  const lowPerformers = ranked.filter((u) => u.percentage < 50).length;

  return (
    <div style={{ width: "100%" }}>
      <SectionTitle title="Productivity" />

      <div style={statGrid}>
        <StatCard title="Avg Completion Rate" value={`${avgRate}%`} icon={Users} />
        <StatCard title="High Performers (≥80%)" value={highPerformers} icon={TrendingUp} />
        <StatCard title="Low Performers (<50%)" value={lowPerformers} icon={TrendingDown} />
      </div>

      <div style={chartCard}>
        <p style={{ margin: "0 0 16px", fontWeight: 600, fontSize: "15px", color: "var(--text-primary)" }}>
          Completion Rate by User (Top 10)
        </p>

        <div style={{ display: "flex", gap: "16px", marginBottom: "12px", flexWrap: "wrap" }}>
          {[
            { color: "#22c55e", label: "High (≥80%)" },
            { color: "#f59e0b", label: "Medium (50–79%)" },
            { color: "#ef4444", label: "Low (<50%)" },
          ].map(({ color, label }) => (
            <div key={label} style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <span
                style={{
                  width: "10px",
                  height: "10px",
                  borderRadius: "2px",
                  background: color,
                  display: "inline-block",
                }}
              />
              <span style={{ fontSize: "12px", color: "var(--text-secondary)" }}>{label}</span>
            </div>
          ))}
        </div>

        <div style={{ width: "100%", height: 350, minWidth: 0 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} layout="vertical">
              <XAxis
                type="number"
                domain={[0, 100]}
                unit="%"
                tick={{ fill: "var(--text-secondary)" }}
                axisLine={{ stroke: "var(--border)" }}
                tickLine={{ stroke: "var(--border)" }}
              />
              <YAxis
                dataKey="userId"
                type="category"
                width={60}
                tick={{ fill: "var(--text-secondary)" }}
                axisLine={{ stroke: "var(--border)" }}
                tickLine={{ stroke: "var(--border)" }}
              />
              <Tooltip
                formatter={(value) => `${value}%`}
                contentStyle={{
                  background: "var(--surface)",
                  color: "var(--text-primary)",
                  border: "1px solid var(--border)",
                }}
              />
              <Bar dataKey="percentage" radius={[0, 6, 6, 0]}>
                {chartData.map((entry, index) => (
                  <Cell key={index} fill={getColor(entry.percentage)} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
