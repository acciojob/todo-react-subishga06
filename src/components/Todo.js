import React from "react";

function Todo({ tasks, onDelete }) {
  return (
    <div className="todo-list">
      {tasks.length === 0 ? (
        <p>No tasks added yet!</p>
      ) : (
        tasks.map((task, index) => (
          <div key={index} className="task">
            <span>{task}</span>
            <button onClick={() => onDelete(index)}>Delete</button>
          </div>
        ))
      )}
    </div>
  );
}

export default Todo;
