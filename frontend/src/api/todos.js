const BASE_URL = "http://localhost:5001/todos";

function handleResponse(res) {
  if (!res.ok) {
    throw new Error(`HTTP-Fehler: ${res.status}`);
  }
  return res.json();
}

// Abbrufen alle todos
export async function fetchTodos() {
  const res = await fetch(BASE_URL);
  return handleResponse(res);
}

// Eine Todo erstellen
export async function createTodo(title) {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ title }),
  });

  return handleResponse(res);
}

// Aktulisieren des todos
export async function updateTodo(id, update) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(update),
  });

  return handleResponse(res);
}

//Löschen des todos
export async function deleteTodo(id) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
  });

  return handleResponse(res);
}
