const POSTS_URL = "https://jsonplaceholder.typicode.com/posts";

export async function fetchPosts(options = {}) {
  const response = await fetch(POSTS_URL, options);

  if (!response.ok) {
    throw new Error("Failed to fetch posts");
  }

  return response.json();
}
