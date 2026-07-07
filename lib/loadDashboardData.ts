import { fetchUsers, User } from "./fetchUsers";
import { fetchPosts, Post } from "./fetchPosts";
import { fetchTodos, Todo } from "./fetchTodos";
import { fetchTrivia, TriviaResponse } from "./fetchTrivia";
import { fetchCountries, Country } from "./fetchCountries";
import { getUserStats, UserStats } from "@/modules/userStats";
import { getPostStats, PostStats } from "@/modules/postStats";
import { getProductivityStats, ProductivityStat } from "@/modules/productivityStats";
import { triviaScorer, TriviaStats } from "@/modules/triviaStats";
import { getCountryStats, CountryStats } from "@/modules/countryStats";

const noStore: RequestInit = { cache: "no-store" };

export interface DashboardDataPayload {
  dashboardData: {
    users: User[];
    posts: Post[];
    todos: Todo[];
    userStats: UserStats;
    postStats: PostStats;
    productivityStats: ProductivityStat[];
    triviaStats: TriviaStats;
    countryStats: CountryStats;
  };
  errors: string[];
  loadTime: string;
}

export async function loadDashboardData(): Promise<DashboardDataPayload> {
  const startTime = Date.now();

  const results = await Promise.allSettled([
    fetchUsers(noStore),
    fetchPosts(noStore),
    fetchTodos(noStore),
    fetchTrivia(noStore),
  ]);

  const users: User[] = results[0].status === "fulfilled" ? results[0].value : [];
  const posts: Post[] = results[1].status === "fulfilled" ? results[1].value : [];
  const todos: Todo[] = results[2].status === "fulfilled" ? results[2].value : [];
  const trivia: TriviaResponse =
    results[3].status === "fulfilled" ? results[3].value : { results: [] };

  const countries: Country[] = await fetchCountries();

  const errors: string[] = [];
  results.forEach((result) => {
    if (result.status === "rejected") {
      errors.push(result.reason?.message || "Unknown fetch error");
    }
  });

  const loadTime = ((Date.now() - startTime) / 1000).toFixed(2);

  return {
    dashboardData: {
      users,
      posts,
      todos,
      userStats: getUserStats(users),
      postStats: getPostStats(posts),
      productivityStats: getProductivityStats(todos),
      triviaStats: triviaScorer(trivia),
      countryStats: getCountryStats(countries),
    },
    errors,
    loadTime,
  };
}
