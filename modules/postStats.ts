import { Post } from "../lib/fetchPosts";

export interface LeaderboardEntry {
  user: string;
  postCount: number;
}

export interface PostStats {
  totalPosts: number;
  topPoster: LeaderboardEntry;
  leaderboard: LeaderboardEntry[];
}

export function getPostStats(posts: Post[]): PostStats {
  const postsPerUser: Record<number, number> = {};

  posts.forEach((post) => {
    postsPerUser[post.userId] = (postsPerUser[post.userId] || 0) + 1;
  });

  const leaderboard: LeaderboardEntry[] = Object.entries(postsPerUser)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([userId, count]) => ({
      user: `User ${userId}`,
      postCount: count,
    }));

  return {
    totalPosts: posts.length,
    topPoster: leaderboard[0],
    leaderboard,
  };
}
