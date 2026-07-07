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
import { CountryStats } from "@/modules/countryStats";

export interface CountriesPanelProps {
  countryStats: CountryStats;
}

export default function CountriesPanel({ countryStats }: CountriesPanelProps) {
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
    <div className="w-full">
      <SectionTitle title="Countries" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full mb-4">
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

      <div className="w-full bg-white dark:bg-slate-800 rounded-xl p-5 border border-slate-200 dark:border-slate-700 shadow-sm mb-4">
        <p className="m-0 mb-4 font-semibold text-[15px] text-slate-900 dark:text-slate-100">
          Top 5 Asian Countries by Population
        </p>

        <div className="w-full h-[350px] min-w-0">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              margin={{
                top: 10,
                right: 20,
                left: 50,
                bottom: 10,
              }}
            >
              <XAxis
                dataKey="country"
                tick={{ fill: "currentColor" }}
                className="text-slate-500 dark:text-slate-400"
                axisLine={{ stroke: "currentColor", opacity: 0.2 }}
                tickLine={{ stroke: "currentColor", opacity: 0.2 }}
              />
              <YAxis
                tick={{ fill: "currentColor" }}
                className="text-slate-500 dark:text-slate-400"
                axisLine={{ stroke: "currentColor", opacity: 0.2 }}
                tickLine={{ stroke: "currentColor", opacity: 0.2 }}
              />
              <Tooltip
                formatter={(value: any) => value ? Number(value).toLocaleString() : ""}
                contentStyle={{
                  background: "var(--color-surface)", // Need to use tailwind classes where possible, inline for recharts
                  color: "var(--color-text-primary)",
                  border: "1px solid var(--color-border)",
                  borderRadius: '0.5rem',
                }}
                cursor={{ fill: 'rgba(148, 163, 184, 0.1)' }}
              />
              <Bar dataKey="population" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 mb-4 w-full">
        <div className="relative flex-1 min-w-[280px]">
          <span
            className={`absolute left-3.5 top-1/2 -translate-y-1/2 text-lg pointer-events-none transition-colors ${
              searchFocused ? "text-sky-500" : "text-slate-400"
            }`}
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
            className={`w-full py-3 pr-4 pl-10 text-sm text-slate-900 dark:text-slate-100 bg-white dark:bg-slate-800 rounded-lg outline-none transition-all ${
              searchFocused
                ? "border border-sky-300 dark:border-sky-700 ring-4 ring-sky-500/10"
                : "border border-slate-200 dark:border-slate-700 shadow-sm"
            }`}
          />
        </div>

        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full shadow-sm shrink-0">
          <span className="w-2 h-2 rounded-full bg-green-500" />
          <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
            Showing{" "}
            <strong className="text-slate-900 dark:text-slate-100 font-bold">
              {filteredCountries.length}
            </strong>{" "}
            {filteredCountries.length === 1 ? "country" : "countries"}
          </span>
        </div>
      </div>

      {filteredCountries.length === 0 ? (
        <div className="w-full bg-white dark:bg-slate-800 rounded-xl p-8 border border-slate-200 dark:border-slate-700 shadow-sm text-center">
          <p className="m-0 text-base font-semibold text-slate-900 dark:text-slate-100">
            No countries match your search
          </p>
          <p className="mt-1.5 mb-0 text-sm text-slate-500 dark:text-slate-400">
            Try a different name or clear the search field
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 w-full">
          {filteredCountries.map((country, idx) => (
            <div key={idx} className="bg-white dark:bg-slate-800 rounded-lg p-3.5 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col gap-1 hover:shadow-md transition-shadow">
              <p className="m-0 font-semibold text-[15px] text-slate-900 dark:text-slate-100">
                {country.name.common}
              </p>
              <p className="m-0 text-[13px] text-slate-500 dark:text-slate-400">
                Population:{" "}
                <strong className="text-slate-900 dark:text-slate-100 font-medium">
                  {country.population.toLocaleString()}
                </strong>
              </p>
              {country.capital?.[0] && (
                <p className="m-0 text-[13px] text-slate-500 dark:text-slate-400">
                  Capital:{" "}
                  <strong className="text-slate-900 dark:text-slate-100 font-medium">{country.capital[0]}</strong>
                </p>
              )}
              <p className="m-0 text-[13px] text-slate-500 dark:text-slate-400">
                Region:{" "}
                <strong className="text-slate-900 dark:text-slate-100 font-medium">{country.region}</strong>
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
