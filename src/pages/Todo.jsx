import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTodo, updateTodo, deleteTodo } from "../redux/todoSlice";
import PageHeader from "../components/PageHeader";

const Todo = () => {
  const [text, setText] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const todos = useSelector((state) => state.todos.items);
   const dispatch = useDispatch();

  const handleSubmit = (event) => {
    event.preventDefault();
    const value = text.trim();
    if (!value) {
      setError("Please enter a task before saving.");
      return;
    }
    if (editingId) {
      dispatch(updateTodo({ id: editingId, text: value }));
      setEditingId(null);
    } else {
      dispatch(addTodo(value));
    }
    setText("");
    setError("");
  };

  const handleEdit = (todo) => {
    setText(todo.text);
    setEditingId(todo.id);
    setError("");
  };

  const cancelEdit = () => {
    setText("");
    setEditingId(null);
    setError("");
  };

  return (
    <main className="container py-5">
      <PageHeader eyebrow="STAY ORGANIZED" title="My Todo List" description="Add tasks, edit them when plans change, and remove completed items." />
      <section className="content-card mx-auto">
        <form onSubmit={handleSubmit} className="d-flex flex-column flex-sm-row gap-2">
          <input
            className="form-control form-control-lg"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter todo"
            aria-label="Todo-text"
          />
          <button className="btn btn-primary px-4 text-nowrap" type="submit">
            {editingId ? "Update Task" : "Add Task"}
          </button>
          {editingId && (
            <button className="btn btn-outline-secondary" type="button" onClick={cancelEdit}>
              Cancel
            </button>
          )}
        </form>
        {error && (
          <div className="text-danger small mt-2" role="alert">
            {error}
          </div>
        )}
        <div className="d-flex justify-content-between align-items-center mt-4 mb-3">
          <h2 className="h5 mb-0">Your tasks</h2>
          <span className="count-pill">
            {todos.length} {todos.length === 1 ? "task" : "tasks"}
          </span>
        </div>
        {todos.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">✓</div>
            <p className="mb-0">No tasks yet. Add your first task above.</p>
          </div>
        ) : (
          <ul className="list-group list-group-flush">
            {todos.map((todo) => (
              <li className="list-group-item todo-row px-0 d-flex" key={todo.id}>
                <span className="todo-text">{todo.text}</span>
                <div className="d-flex gap-2">
                  <button
                    className="btn btn-sm btn-outline-primary"
                    onClick={() => handleEdit(todo)}
                    type="button"
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => dispatch(deleteTodo(todo.id))}
                    type="button"
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
};

export default Todo;
