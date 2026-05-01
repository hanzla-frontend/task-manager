import React from "react";

const TaskList = ({ tasks, deleteTask, handleEdit }) => {
  return (
    <div className="list">
      {tasks.map((task) => (
        <div className="card" key={task._id}>
          <div>
            <h3>{task.title}</h3>
            <p>{task.description}</p>
            <span className={`status ${task.status}`}>
              {task.status}
            </span>
          </div>

          <div className="btn-group">
            <button
              className="edit-btn"
              onClick={() => handleEdit(task)}
            >
              Edit
            </button>

            <button
              className="delete-btn"
              onClick={() => deleteTask(task._id)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TaskList;