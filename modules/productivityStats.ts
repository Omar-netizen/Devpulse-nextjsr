import { Todo } from "../lib/fetchTodos";

export interface ProductivityStat {
  userId: string;
  percentage: number;
}

export function getProductivityStats(todos: Todo[]): ProductivityStat[] {
  const stats: Record<number, { total: number; completed: number }> = {};

  todos.forEach((todo) => {
    if (!stats[todo.userId]) {
      stats[todo.userId] = { total: 0, completed: 0 };
    }
    stats[todo.userId].total++;
    if (todo.completed) {
      stats[todo.userId].completed++;
    }
  });

  const completionRates: ProductivityStat[] = Object.entries(stats).map(([userId, data]) => ({
    userId,
    percentage: Math.round((data.completed / data.total) * 100),
  }));

  return completionRates.sort((a, b) => b.percentage - a.percentage);
}
