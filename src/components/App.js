import React, { useState } from "react";
import Todo from "./Todo";        // Todo.js is in the same folder
import "../styles.css";           // styles.css is in src/

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  const handleAddTask = () => {
    if (input.trim() === "") return;
    setTasks([...tasks, input]);
    setInput("");
  };

  const handleDeleteTask = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  };

  return (
    <div className="app">
      <h1>React To-Do List</h1>
      <div className="input-container">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter a task..."
        />
        <button onClick={handleAddTask}>Add Todo</button>
      </div>
      <Todo tasks={tasks} onDelete={handleDeleteTask} />
    </div>
  );
}

export default App;
