const API_URL = "http://127.0.0.1:8000/api";

export async function apiRequest(endpoint: string, options: RequestInit = {}) {
  const token = document.cookie
    .split("; ")
    .find((row) => row.startsWith("access="))
    ?.split("=")[1];

  const res = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: token ? `Bearer ${token}` : "",
      ...options.headers,
    },
  });

  if (!res.ok) {
    throw new Error("API request failed");
  }

  return res.json();
}