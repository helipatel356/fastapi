import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import { createTask, deleteTask, getTasks, updateTask } from "../services/api";

export default function DashboardPage() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function loadTasks() {
    setLoading(true);
    try {
      const taskList = await getTasks();
      setTasks(taskList);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load tasks");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  async function handleCreate(payload) {
    try {
      await createTask(payload);
      setMessage("Task created");
      await loadTasks();
    } catch (err) {
      setError(err.response?.data?.message || "Could not create task");
    }
  }

  async function handleUpdate(taskId, payload) {
    try {
      await updateTask(taskId, payload);
      setMessage("Task updated");
      await loadTasks();
    } catch (err) {
      setError(err.response?.data?.message || "Could not update task");
    }
  }

  async function handleDelete(taskId) {
    try {
      await deleteTask(taskId);
      setMessage("Task deleted");
      await loadTasks();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Could not delete task. Only admins can delete tasks."
      );
    }
  }

  function handleLogout() {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    navigate("/login");
  }

  return (
    <main className="page page-dashboard">
      <section className="dashboard-header">
        <div>
          <h1>Task Dashboard</h1>
          <p className="muted">Create, update, and manage protected tasks.</p>
        </div>
        <button className="button-secondary" onClick={handleLogout}>
          Logout
        </button>
      </section>

      <section className="card">
        <h2>Create Task</h2>
        <TaskForm onSubmit={handleCreate} />
      </section>

      <section className="card">
        <h2>Your Tasks</h2>
        {loading ? (
          <p className="muted">Loading tasks...</p>
        ) : (
          <TaskList tasks={tasks} onUpdate={handleUpdate} onDelete={handleDelete} />
        )}
      </section>

      {message && <p className="msg-success">{message}</p>}
      {error && <p className="msg-error">{error}</p>}
    </main>
  );
}
