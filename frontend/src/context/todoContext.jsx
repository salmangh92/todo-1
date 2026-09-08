import { createContext, useContext, useEffect, useState } from "react";
import { createTodo, deleteTodo, fetchTodos, updateTodo } from "../api/todos";
import { useAuth } from "./authContext";

const TodoContext = createContext();

export function TodoProvider({ children }) {
  const { isLoggedIn } = useAuth();

  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("all");
  const [editingId, setEditingId] = useState(null);
  const [newTitle, setNewTitle] = useState("");

  //get todos
  useEffect(() => {
    if (!isLoggedIn) {
      return;
    }

    async function getTodos() {
      try {
        const todos = await fetchTodos();
        setTodos(todos);
      } catch (error) {
        console.error(error);
      }
    }
    getTodos();
  }, [isLoggedIn]);

  //erstellen todo
  async function addTodo(title) {
    const newTodo = await createTodo(title);
    setTodos((prev) => [...prev, newTodo]);
  }

  // aktuiliesiren des todos
  async function handleUpdate(id, update) {
    const updatedTodo = await updateTodo(id, update);

    setTodos((prev) =>
      prev.map((todo) => (todo._id === id ? updatedTodo : todo)),
    );
  }

  // Löschen des todos
  async function handleDelete(id) {
    await deleteTodo(id);
    setTodos((prev) => prev.filter((t) => t._id !== id));
  }
  return (
    <TodoContext.Provider
      value={{
        todos,
        filter,
        setFilter,
        addTodo,
        handleUpdate,
        editingId,
        setEditingId,
        newTitle,
        setNewTitle,
        handleDelete,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useTodos = () => useContext(TodoContext);
