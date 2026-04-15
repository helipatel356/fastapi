import { useState } from "react";

import TaskForm from "./TaskForm";

export default function TaskList({ tasks, onUpdate, onDelete }) {
  const [editingTaskId, setEditingTaskId] = useState(null);

  if (tasks.length === 0) {
    return <p className="muted">No tasks yet. Create your first task.</p>;
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <article key={task.id} className="task-card">
          {editingTaskId === task.id ? (
            <TaskForm
              initialValue={task}
              onSubmit={async (payload) => {
                await onUpdate(task.id, payload);
                setEditingTaskId(null);
              }}
              onCancel={() => setEditingTaskId(null)}
            />
          ) : (
            <>
              <h3>{task.title}</h3>
              <p>{task.description || "No description"}</p>
              <div className="task-meta">Task ID: {task.id}</div>
              <div className="task-actions">
                <button type="button" onClick={() => setEditingTaskId(task.id)}>
                  Edit
                </button>
                <button
                  type="button"
                  className="button-danger"
                  onClick={() => onDelete(task.id)}
                >
                  Delete
                </button>
              </div>
            </>
          )}
        </article>
      ))}
    </div>
  );
}
