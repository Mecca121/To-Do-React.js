import React from "react";
import TodoItem from "./TodoItem";

/**
 * @param {{ todos: Array, toggleTodo: (id: string) => void, deleteTodo: (id: string) => void, updateTodo: (id: string, newText: string) => void }} props
 */
export default function TodoList({ todos, toggleTodo, deleteTodo, updateTodo }) {
  if (todos.length === 0) {
    return <p aria-live="polite">No todos yet. Add one above.</p>;
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          toggleTodo={toggleTodo}
          deleteTodo={deleteTodo}
          updateTodo={updateTodo}
        />
      ))}
    </ul>
  );
}
