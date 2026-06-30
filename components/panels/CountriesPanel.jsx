"use client";

import { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import SectionTitle from "../shared/SectionTitle";
import StatCard from "../shared/StatCard";
import { Globe, Users } from "lucide-react";

const chartCard = {
  width: "100%",
  background: "var(--surface)",
  borderRadius: "12px",
  padding: "20px",
  border: "1px solid var(--border)",
  boxShadow: "0 1px 3px rgba(0, 0, 0, 0.06), 0 4px 12px rgba(0, 0, 0, 0.04)",
  boxSizing: "border-box",
};

const statGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
  gap: "16px",
  marginBottom: "16px",
  width: "100%",
};

const countryCardStyle = {
  background: "var(--surface)",
  borderRadius: "10px",
  padding: "14px 16px",
  border: "1px solid var(--border)",
  boxShadow: "0 1px 3px rgba(0, 0, 0, 0.04)",
  display: "flex",
  flexDirection: "column",
  gap: "4px",
};

export default function CountriesPanel({ countryStats }) {
  const [search, setSearch] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);

  const allCountries = countryStats?.allCountries || [];
  const top5 = countryStats?.topCountries || [];

  const filteredCountries = allCountries.filter((country) =>
    country.name.common.toLowerCase().includes(search.toLowerCase())
  );

  const chartData = top5.map((country) => ({
    country: country.name.common,
    population: country.population,
  }));

  return (
    <div style={{ width: "100%" }}>
      <SectionTitle title="Countries" />

      <div style={statGrid}>
        <StatCard
          title="Total Countries"
          value={countryStats?.totalCountries ?? 0}
          icon={Globe}
        />
        <StatCard
          title="Total Population"
          value={countryStats?.totalPopulation?.toLocaleString() ?? 0}
          icon={Users}
        />
      </div>

      <div style={{ ...chartCard, marginBottom: "16px" }}>
        <p style={{ margin: "0 0 16px", fontSize: "15px", fontWeight: 600, color: "var(--text-primary)" }}>
          Top 5 Asian Countries by Population
        </p>

        <div style={{ width: "100%", height: 350, minWidth: 0 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart  data={chartData}
  margin={{
    top: 10,
    right: 20,
    left: 50,
    bottom: 10,
  }}
>
              <XAxis
                dataKey="country"
                tick={{ fill: "var(--text-secondary)" }}
                axisLine={{ stroke: "var(--border)" }}
                tickLine={{ stroke: "var(--border)" }}
              />
              <YAxis
                tick={{ fill: "var(--text-secondary)" }}
                axisLine={{ stroke: "var(--border)" }}
                tickLine={{ stroke: "var(--border)" }}
              />
              <Tooltip
                formatter={(value) => value.toLocaleString()}
                contentStyle={{
                  background: "var(--surface)",
                  color: "var(--text-primary)",
                  border: "1px solid var(--border)",
                }}
              />
              <Bar dataKey="population" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: "12px",
          marginBottom: "16px",
          width: "100%",
        }}
      >
        <div style={{ position: "relative", flex: "1 1 280px", minWidth: "0" }}>
          <span
            style={{
              position: "absolute",
              left: "14px",
              top: "50%",
              transform: "translateY(-50%)",
              color: searchFocused ? "#3b82f6" : "#94a3b8",
              fontSize: "16px",
              pointerEvents: "none",
              transition: "color 0.2s ease",
            }}
          >
            ⌕
          </span>

          <input
            type="text"
            placeholder="Search country..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            style={{
              width: "100%",
              padding: "12px 16px 12px 40px",
              fontSize: "14px",
              color: "var(--text-primary)",
              background: "var(--surface)",
              border: `1px solid ${searchFocused ? "#93c5fd" : "var(--border)"}`,
              borderRadius: "10px",
              outline: "none",
              boxShadow: searchFocused
                ? "0 0 0 3px rgba(59, 130, 246, 0.12)"
                : "0 1px 3px rgba(0, 0, 0, 0.04)",
              transition: "all 0.2s ease",
              boxSizing: "border-box",
            }}
          />
        </div>

        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "8px 16px",
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: "999px",
            boxShadow: "0 1px 3px rgba(0, 0, 0, 0.04)",
            flexShrink: 0,
          }}
        >
          <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#22c55e" }} />
          <span style={{ fontSize: "14px", fontWeight: 500, color: "var(--text-secondary)" }}>
            Showing{" "}
            <strong style={{ color: "var(--text-primary)", fontWeight: 700 }}>
              {filteredCountries.length}
            </strong>{" "}
            {filteredCountries.length === 1 ? "country" : "countries"}
          </span>
        </div>
      </div>

      {filteredCountries.length === 0 ? (
        <div style={{ ...chartCard, textAlign: "center", padding: "32px 20px" }}>
          <p style={{ margin: 0, fontSize: "16px", fontWeight: 600, color: "var(--text-primary)" }}>
            No countries match your search
          </p>
          <p style={{ margin: "6px 0 0", fontSize: "14px", color: "var(--text-secondary)" }}>
            Try a different name or clear the search field
          </p>
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "12px",
            width: "100%",
          }}
        >
          {filteredCountries.map((country, idx) => (
            <div key={idx} style={countryCardStyle}>
              <p style={{ margin: 0, fontWeight: 600, fontSize: "15px", color: "var(--text-primary)" }}>
                {country.name.common}
              </p>
              <p style={{ margin: 0, fontSize: "13px", color: "var(--text-secondary)" }}>
                Population:{" "}
                <strong style={{ color: "var(--text-primary)" }}>
                  {country.population.toLocaleString()}
                </strong>
              </p>
              {country.capital?.[0] && (
                <p style={{ margin: 0, fontSize: "13px", color: "var(--text-secondary)" }}>
                  Capital:{" "}
                  <strong style={{ color: "var(--text-primary)" }}>{country.capital[0]}</strong>
                </p>
              )}
              <p style={{ margin: 0, fontSize: "13px", color: "var(--text-secondary)" }}>
                Region:{" "}
                <strong style={{ color: "var(--text-primary)" }}>{country.region}</strong>
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
