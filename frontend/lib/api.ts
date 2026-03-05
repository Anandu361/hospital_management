const API_URL = "http://127.0.0.1:8000/api";

export async function apiRequest(endpoint: string, options: any = {}) {
  const token = localStorage.getItem("access");

  const res = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: token ? `Bearer ${token}` : "",
      ...options.headers,
    },
  });

  return res.json();
}