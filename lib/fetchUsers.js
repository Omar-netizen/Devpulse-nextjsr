const USERS_URL = "https://jsonplaceholder.typicode.com/users";

export async function fetchUsers(options = {}) {
  const response = await fetch(USERS_URL, options);

  if (!response.ok) {
    throw new Error("Failed to fetch users");
  }

  return response.json();
}
