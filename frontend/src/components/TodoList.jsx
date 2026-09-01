import { useTodos } from "../context/todoContext";
import TodoModal from "./TodoModal";
import { RiDeleteBin6Line } from "react-icons/ri";
import { FaRegEdit } from "react-icons/fa";

function TodoList() {
  const {
    todos,
    filter,
    handleUpdate,
    setEditingId,
    setNewTitle,
    editingId,
    handleDelete,
  } = useTodos();

  function startEdit(todo) {
    setEditingId(todo._id);
    setNewTitle(todo.title);
  }

  const filteredTodos = todos.filter((todo) => {
    if (filter === "completed") return todo.completed;
    if (filter === "open") return !todo.completed;
    return true;
  });

  if (todos.length === 0) {
    return <p>Noch keine Todos - leg direkt los!</p>;
  }

  return (
    <ul className="flex flex-col gap-2">
      {filteredTodos.map((todo) => (
        <li
          key={todo._id}
          className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 transition hover:border-slate-300"
        >
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() =>
              handleUpdate(todo._id, { completed: !todo.completed })
            }
            className="h-4 w-4 shrink-0 cursor-pointer accent-indigo-600"
          />
          {editingId === todo._id ? (
            <TodoModal todo={todo} />
          ) : (
            <>
              <span
                className={`flex-1 text-sm ${todo.completed ? "text-slate-400 line-through" : "text-slate-800"}`}
              >
                {todo.title}
              </span>
              {!todo.completed && (
                <button
                  type="button"
                  onClick={() => startEdit(todo)}
                  aria-label="Bearbeiten"
                  title="Bearbeiten"
                  className="cursor-pointer rounded-md p-1 text-base text-indigo-600 transition hover:bg-indigo-50 hover:text-indigo-800"
                >
                  <FaRegEdit />
                </button>
              )}
              <button
                type="button"
                onClick={() => handleDelete(todo._id)}
                aria-label="Löschen"
                title="Löschen"
                className="cursor-pointer rounded-md p-1 text-base text-red-500 transition hover:bg-red-50 hover:text-red-700"
              >
                <RiDeleteBin6Line />
              </button>
            </>
          )}
        </li>
      ))}
    </ul>
  );
}

export default TodoList;
