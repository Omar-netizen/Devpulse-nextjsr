export interface TriviaItem {
  category: string;
  type: string;
  difficulty: string;
  question: string;
  correct_answer: string;
  incorrect_answers: string[];
}

export interface TriviaResponse {
  results: TriviaItem[];
}

const TRIVIA_URL = "https://opentdb.com/api.php?amount=10&type=boolean";

export async function fetchTrivia(options: RequestInit = {}): Promise<TriviaResponse> {
  const response = await fetch(TRIVIA_URL, options);

  if (response.status === 429) {
    return { results: [] };
  }

  if (!response.ok) {
    throw new Error("Failed to fetch trivia");
  }

  return response.json();
}
