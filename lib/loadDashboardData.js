import { fetchUsers } from "./fetchUsers";
import { fetchPosts } from "./fetchPosts";
import { fetchTodos } from "./fetchTodos";
import { fetchTrivia } from "./fetchTrivia";
import { fetchCountries } from "./fetchCountries";
import { getUserStats } from "@/modules/userStats";
import { getPostStats } from "@/modules/postStats";
import { getProductivityStats } from "@/modules/productivityStats";
import { triviaScorer } from "@/modules/triviaStats";
import { getCountryStats } from "@/modules/countryStats";

const noStore = { cache: "no-store" };

export async function loadDashboardData() {
  const startTime = Date.now();

  const results = await Promise.allSettled([
    fetchUsers(noStore),
    fetchPosts(noStore),
    fetchTodos(noStore),
    fetchTrivia(noStore),
  ]);

  const users = results[0].status === "fulfilled" ? results[0].value : [];
  const posts = results[1].status === "fulfilled" ? results[1].value : [];
  const todos = results[2].status === "fulfilled" ? results[2].value : [];
  const trivia =
    results[3].status === "fulfilled" ? results[3].value : { results: [] };

  const countries = await fetchCountries();

  const errors = [];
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
