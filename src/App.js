import React, { useState } from "react";
import ToDoItem from "./ToDo";
import "./styles.css";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const handleAdd = () => {
    if (task.trim() === "") return;
    setTasks([...tasks, { text: task, done: false }]);
    setTask("");
  };

  const handleToggle = (index) => {
    const newTasks = [...tasks];
    newTasks[index].done = !newTasks[index].done;
    setTasks(newTasks);
  };

  const handleDelete = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  return (
    <div className="container">
      <h1>ToDo List </h1>
      <div className="form">
        <input
          type="text"
          value={task}
          placeholder="ADD Task"
          onChange={(e) => setTask(e.target.value)}
        />
        <button onClick={handleAdd}>ADD</button>
      </div>
      <ul>
        {tasks.map((t, i) => (
          <ToDoItem
            key={i}
            task={t}
            index={i}
            onToggle={handleToggle}
            onDelete={handleDelete}
          />
        ))}
      </ul>
    </div>
  );
}

export default App;
