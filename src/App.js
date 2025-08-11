import React, { useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!task.trim()) return;
    setTasks([...tasks, { id: Date.now(), text: task, completed: false }]);
    setTask("");
  };

  const toggleComplete = (id) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  return (
    <div className="app">
      <h1>Todo App</h1>

      <form onSubmit={handleAddTask} className="task-form">
        <input
          type="text"
          placeholder="Nhập công việc..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button type="submit">Thêm</button>
      </form>

      <ul className="task-list">
        {tasks.map((t) => (
          <li key={t.id} className={t.completed ? "completed" : ""}>
            <span onClick={() => toggleComplete(t.id)}>{t.text}</span>
            <button onClick={() => deleteTask(t.id)}>Xóa</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
