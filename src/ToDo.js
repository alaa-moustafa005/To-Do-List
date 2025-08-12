import React from "react";

function ToDoItem({ task, index, onToggle, onDelete }) {
  return (
    <li className={task.done ? "done" : ""}>
      {task.text}
      <div className="buttons">
        <button onClick={() => onToggle(index)}>
          {task.done ? "↩️" : "✅"}
        </button>
        <button onClick={() => onDelete(index)}>🗑️</button>
      </div>
    </li>
  );
}

export default ToDoItem;
