import React, { useState, useEffect } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import axios from "axios";
import "./App.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { toast } from "react-toastify";

const App = () => {
  const [tasks, setTasks] = useState([]);
  const [editTask, setEditTask] = useState(null);

  // GET TASKS
  const fetchTasks = async () => {

 
    const res = await axios.get("http://localhost:5000/api/tasks");
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // DELETE TASK
  const deleteTask = async (id) => {
    await axios.delete(`http://localhost:5000/api/tasks/${id}`);
    fetchTasks();
     toast.info("Task delete successfully 🎉");    // 🔥
  };

  // EDIT CLICK
  const handleEdit = (task) => {
    setEditTask(task);
  };

  return (
    <div className="container">
      <h1>📝 Task Manager</h1>

      <TaskForm
        fetchTasks={fetchTasks}
        editTask={editTask}
        setEditTask={setEditTask}
      />

      <TaskList
        tasks={tasks}
        deleteTask={deleteTask}
        handleEdit={handleEdit}
      />
      <ToastContainer />
    </div>
  );
};

export default App;