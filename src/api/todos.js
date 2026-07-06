import { API_BASE_URL } from "./config.js";

async function apiRequest(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || "요청에 실패했습니다.");
  }

  return response.json();
}

export function fetchTodos() {
  return apiRequest("");
}

export function createTodo(text) {
  return apiRequest("", {
    method: "POST",
    body: { text },
  });
}

export function updateTodo(id, updates) {
  return apiRequest(`/${id}`, {
    method: "PATCH",
    body: updates,
  });
}

export function deleteTodo(id) {
  return apiRequest(`/${id}`, { method: "DELETE" });
}
