"use client";

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

import SectionTitle from "../shared/SectionTitle";

const chartCard = {
  width: "100%",
  background: "var(--surface)",
  borderRadius: "12px",
  padding: "20px",
  border: "1px solid var(--border)",
  boxShadow: "0 1px 3px rgba(0, 0, 0, 0.06), 0 4px 12px rgba(0, 0, 0, 0.04)",
  boxSizing: "border-box",
};

const scoreCardStyle = {
  flex: 1,
  padding: "12px",
  borderRadius: "10px",
  background: "var(--bg)",
  border: "1px solid var(--border)",
  textAlign: "center",
};

export default function TriviaPanel({ triviaStats }) {
  const difficultyCounts = triviaStats?.difficultyCounts ?? [];

  const easy = difficultyCounts.find((d) => d.difficulty === "easy")?.count ?? 0;
  const medium = difficultyCounts.find((d) => d.difficulty === "medium")?.count ?? 0;
  const hard = difficultyCounts.find((d) => d.difficulty === "hard")?.count ?? 0;
  const total = easy + medium + hard;

  const questions = triviaStats?.questions ?? [];

  const data = [
    { name: "Easy", value: easy },
    { name: "Medium", value: medium },
    { name: "Hard", value: hard },
  ];

  const colors = ["#22c55e", "#f59e0b", "#ef4444"];

  return (
    <div style={{ width: "100%" }}>
      <SectionTitle title="Trivia Analytics" />

      <div style={{ display: "flex", gap: "10px", marginBottom: "16px" }}>
        <div style={scoreCardStyle}>
          <p>Total Questions</p>
          <strong>{total}</strong>
        </div>
        <div style={scoreCardStyle}>
          <p>Easy</p>
          <strong>{easy}</strong>
        </div>
        <div style={scoreCardStyle}>
          <p>Medium</p>
          <strong>{medium}</strong>
        </div>
        <div style={scoreCardStyle}>
          <p>Hard</p>
          <strong>{hard}</strong>
        </div>
      </div>

      <div style={chartCard}>
        <p style={{ fontWeight: 600, marginBottom: 10 }}>Questions by Difficulty</p>

        <ResponsiveContainer width="100%" height={320}>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              outerRadius={110}
              innerRadius={60}
              label
            >
              {data.map((_, index) => (
                <Cell key={index} fill={colors[index]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div style={{ ...chartCard, marginTop: "16px" }}>
        <p style={{ fontWeight: 600, marginBottom: 10 }}>Question Results</p>

        {questions.length > 0 ? (
          <ul style={{ margin: 0, paddingLeft: "20px" }}>
            {questions.map((q, idx) => (
              <li key={idx} style={{ marginBottom: "8px" }}>
                <span>{q.question}</span>{" "}
                <strong style={{ color: q.answer === "True" ? "var(--success)" : "var(--danger)" }}>
                  ({q.answer})
                </strong>
              </li>
            ))}
          </ul>
        ) : (
          <p style={{ color: "#94a3b8", fontSize: "14px" }}>
            No trivia data available — API may be rate limited. Try refreshing in a moment.
          </p>
        )}
      </div>
    </div>
  );
}
