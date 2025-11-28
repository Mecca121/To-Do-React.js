import React, { useEffect, useState } from "react";
import TodoList from "./components/TodoList";
import "./styles.css";

/**
 * @typedef {Object} Todo
 * @property {string} id
 * @property {string} text
 * @property {boolean} completed
 */

export default function App() {
  /** @type {[Todo[], Function]} */
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  /** @type {["all" | "active" | "completed", Function]} */
  const [filter, setFilter] = useState("all");
  const [input, setInput] = useState("");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  /** @param {string} text */
  const addTodo = (text) => {
    if (!text.trim()) return;
    setTodos([...todos, { id: crypto.randomUUID?.() ?? Date.now().toString(), text, completed: false }]);
    setInput("");
  };

  /** @param {string} id @param {string} newText */
  const updateTodo = (id, newText) => {
    setTodos(todos.map(t => (t.id === id ? { ...t, text: newText } : t)));
  };

  /** @param {string} id */
  const toggleTodo = (id) => {
    setTodos(todos.map(t => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  /** @param {string} id */
  const deleteTodo = (id) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  const filteredTodos = todos.filter(t => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  return (
    <div className="app">
      <h1>Todo App</h1>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          addTodo(input);
        }}
        aria-label="Add todo form"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a new task..."
          aria-label="Todo input"
        />
        <button type="submit">Add</button>
      </form>

      <div className="filters" role="tablist" aria-label="Filter todos">
        <button
          onClick={() => setFilter("all")}
          aria-pressed={filter === "all"}
          role="tab"
        >
          All
        </button>
        <button
          onClick={() => setFilter("active")}
          aria-pressed={filter === "active"}
          role="tab"
        >
          Active
        </button>
        <button
          onClick={() => setFilter("completed")}
          aria-pressed={filter === "completed"}
          role="tab"
        >
          Completed
        </button>
      </div>

      <TodoList
        todos={filteredTodos}
        toggleTodo={toggleTodo}
        deleteTodo={deleteTodo}
        updateTodo={updateTodo}
      />
    </div>
  );
}
