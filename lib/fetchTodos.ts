export interface Todo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

const TODOS_URL = "https://jsonplaceholder.typicode.com/todos";

export async function fetchTodos(options: RequestInit = {}): Promise<Todo[]> {
  const response = await fetch(TODOS_URL, options);

  if (!response.ok) {
    throw new Error("Failed to fetch todos");
  }

  return response.json();
}
