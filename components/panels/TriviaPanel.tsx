import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

import SectionTitle from "../shared/SectionTitle";
import { TriviaStats } from "@/modules/triviaStats";

export interface TriviaPanelProps {
  triviaStats: TriviaStats;
}

export default function TriviaPanel({ triviaStats }: TriviaPanelProps) {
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
    <div className="w-full">
      <SectionTitle title="Trivia Analytics" />

      <div className="flex gap-2.5 mb-4 flex-wrap">
        <div className="flex-1 min-w-[100px] p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-center">
          <p className="m-0 text-sm text-slate-500 dark:text-slate-400">Total Questions</p>
          <strong className="block mt-1 text-xl text-slate-900 dark:text-slate-100">{total}</strong>
        </div>
        <div className="flex-1 min-w-[100px] p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-center">
          <p className="m-0 text-sm text-slate-500 dark:text-slate-400">Easy</p>
          <strong className="block mt-1 text-xl text-green-500">{easy}</strong>
        </div>
        <div className="flex-1 min-w-[100px] p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-center">
          <p className="m-0 text-sm text-slate-500 dark:text-slate-400">Medium</p>
          <strong className="block mt-1 text-xl text-amber-500">{medium}</strong>
        </div>
        <div className="flex-1 min-w-[100px] p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-center">
          <p className="m-0 text-sm text-slate-500 dark:text-slate-400">Hard</p>
          <strong className="block mt-1 text-xl text-red-500">{hard}</strong>
        </div>
      </div>

      <div className="w-full bg-white dark:bg-slate-800 rounded-xl p-5 border border-slate-200 dark:border-slate-700 shadow-sm mb-4">
        <p className="m-0 mb-2.5 font-semibold text-[15px] text-slate-900 dark:text-slate-100">Questions by Difficulty</p>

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
                <Cell key={index} fill={colors[index]} stroke="var(--color-surface)" strokeWidth={2} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                background: "var(--color-surface)", // Need to use tailwind classes where possible, inline for recharts
                color: "var(--color-text-primary)",
                border: "1px solid var(--color-border)",
                borderRadius: '0.5rem',
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="w-full bg-white dark:bg-slate-800 rounded-xl p-5 border border-slate-200 dark:border-slate-700 shadow-sm">
        <p className="m-0 mb-2.5 font-semibold text-[15px] text-slate-900 dark:text-slate-100">Question Results</p>

        {questions.length > 0 ? (
          <ul className="m-0 pl-5 text-sm text-slate-600 dark:text-slate-300">
            {questions.map((q, idx) => (
              <li key={idx} className="mb-2">
                <span>{q.question}</span>{" "}
                <strong className={q.answer === "True" ? "text-green-500" : "text-red-500"}>
                  ({q.answer})
                </strong>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-slate-400 text-sm m-0">
            No trivia data available — API may be rate limited. Try refreshing in a moment.
          </p>
        )}
      </div>
    </div>
  );
}
