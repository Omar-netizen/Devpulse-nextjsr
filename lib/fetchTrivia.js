const TRIVIA_URL = "https://opentdb.com/api.php?amount=10&type=boolean";

export async function fetchTrivia(options = {}) {
  const response = await fetch(TRIVIA_URL, options);

  if (response.status === 429) {
    return { results: [] };
  }

  if (!response.ok) {
    throw new Error("Failed to fetch trivia");
  }

  return response.json();
}
