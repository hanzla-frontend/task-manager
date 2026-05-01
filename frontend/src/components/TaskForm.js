import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
const TaskForm = ({ fetchTasks, editTask, setEditTask }) => {
  const [task, setTask] = useState({
    title: "",
    description: "",
    status: "pending",
  });

  // 🔥 AUTO FILL WHEN EDIT
  useEffect(() => {
    if (editTask) {
      setTask({
        title: editTask.title,
        description: editTask.description,
        status: editTask.status,
      });
      
    }
   
  }, [editTask]);

  const handleChange = (e) => {
    setTask({
      ...task,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editTask) {
      // UPDATE
      await axios.put(
        `http://localhost:5000/api/tasks/${editTask._id}`,
        task
      );
      setEditTask(null);
    toast.success("Task updated successfully ✅");
    } else {
      // CREATE
      await axios.post("http://localhost:5000/api/tasks", task);

  toast.success("Task added successfully 🎉");    // 🔥
    }

    setTask({
      title: "",
      description: "",
      status: "pending",
    });

    fetchTasks();
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        name="title"
        placeholder="Title"
        value={task.title}
        onChange={handleChange}
      />

      <input
        name="description"
        placeholder="Description"
        value={task.description}
        onChange={handleChange}
      />

      <select
        name="status"
        value={task.status}
        onChange={handleChange}
      >
        <option value="pending">Pending</option>
        <option value="completed">Completed</option>
      </select>

      <button type="submit">
        {editTask ? "Update Task" : "Add Task"}
      </button>
    </form>
  );
};

export default TaskForm;