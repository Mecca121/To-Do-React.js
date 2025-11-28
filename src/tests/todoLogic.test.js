import { describe, it, expect } from "vitest";

/** @typedef {{id: string, text: string, completed: boolean}} Todo */

/** @param {Todo[]} todos @param {string} id */
function toggleTodo(todos, id) {
  return todos.map(t => (t.id === id ? { ...t, completed: !t.completed } : t));
}

describe("Todo core logic", () => {
  it("toggles a todo", () => {
    const todos = [{ id: "1", text: "Test", completed: false }];
    const updated = toggleTodo(todos, "1");
    expect(updated[0].completed).toBe(true);
  });

  it("adds a todo", () => {
    const todos = [];
    const newTodo = { id: "1", text: "New", completed: false };
    const updated = [...todos, newTodo];
    expect(updated).toHaveLength(1);
    expect(updated[0].text).toBe("New");
  });

  it("deletes a todo", () => {
    const todos = [{ id: "1", text: "Test", completed: false }];
    const updated = todos.filter(t => t.id !== "1");
    expect(updated).toHaveLength(0);
  });

  it("updates a todo text", () => {
    const todos = [{ id: "1", text: "Old", completed: false }];
    const updated = todos.map(t => (t.id === "1" ? { ...t, text: "New" } : t));
    expect(updated[0].text).toBe("New");
  });
});
