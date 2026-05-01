import React from "react";

const TaskItem = ({ task, index, deleteTask }) => {
  return (
    <div className="card">
      <span>{task}</span>

      <button onClick={() => deleteTask(index)}>Delete</button>
    </div>
  );
};

export default TaskItem;