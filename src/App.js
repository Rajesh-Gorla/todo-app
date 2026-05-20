import React, { useState, useEffect } from "react";
import "./App.css";

function App() {

  // =========================================
  // STATE VARIABLES
  // =========================================

  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [editId, setEditId] = useState(null);
  const [filter, setFilter] = useState("all");


  // =========================================
  // LOAD TASKS FROM LOCAL STORAGE
  // =========================================

  useEffect(() => {

    const savedTasks = localStorage.getItem("tasks");

    if (savedTasks !== null) {
      setTasks(JSON.parse(savedTasks));
    }

  }, []);


  // =========================================
  // SAVE TASKS TO LOCAL STORAGE
  // =========================================

  useEffect(() => {

    localStorage.setItem(
      "tasks",
      JSON.stringify(tasks)
    );

  }, [tasks]);


  // =========================================
  // ADD / UPDATE TASK
  // =========================================

  const handleAddTask = () => {

    // Prevent empty task
    if (task.trim() === "") {
      alert("Please enter a task!");
      return;
    }

    
    // UPDATE EXISTING TASK
    // =====================================

    if (editId !== null) {

      const updatedTasks = tasks.map((t) =>
        t.id === editId
          ? { ...t, text: task }
          : t
      );

      setTasks(updatedTasks);

      // Clear edit mode
      setEditId(null);

      // Success popup
      alert("Task updated successfully!");

    } else {

      
      // CREATE NEW TASK
      // =====================================

      const newTask = {
        id: Date.now(),
        text: task,
        completed: false
      };

      // Add task into array
      setTasks([...tasks, newTask]);

      // Success popup
      alert("Task added successfully!");
    }

    // Clear input field
    setTask("");
  };


  // =========================================
  // DELETE TASK
  // =========================================

  const handleDelete = (id) => {

    const updatedTasks = tasks.filter((t) => t.id !== id);

    setTasks(updatedTasks);

    alert("Task deleted successfully!");
  };


  // =========================================
  // EDIT TASK
  // =========================================

  const handleEdit = (task) => {

    setTask(task.text);

    setEditId(task.id);
  };


  // =========================================
  // COMPLETE TASK
  // =========================================

  const handleComplete = (id) => {

    const updatedTasks = tasks.map((t) =>
      t.id === id
        ? { ...t, completed: !t.completed }
        : t
    );

    setTasks(updatedTasks);
  };


  // =========================================
  // FILTER TASKS
  // =========================================

  const filteredTasks = tasks.filter((t) => {

    if (filter === "completed") {
      return t.completed;
    }

    if (filter === "pending") {
      return !t.completed;
    }

    return true;
  });


  // =========================================
  // USER INTERFACE
  // =========================================

  return (

    <div className="container">

      {/* TITLE */}

      <h1>Todo Application</h1>


      {/* INPUT SECTION */}

      <div className="input-section">

        <input
          type="text"
          placeholder="Enter your task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button onClick={handleAddTask}>
          {editId !== null ? "Update" : "Add"}
        </button>

      </div>


      {/* FILTER BUTTONS */}

      <div className="filter-section">

        <button onClick={() => setFilter("all")}>
          All
        </button>

        <button onClick={() => setFilter("completed")}>
          Completed
        </button>

        <button onClick={() => setFilter("pending")}>
          Pending
        </button>

      </div>


      {/* TASK LIST */}

      <ul className="task-list">

        {filteredTasks.map((t) => (

          <li
            key={t.id}
            className={t.completed ? "completed" : ""}
          >

            {/* TASK NAME */}

            <span>{t.text}</span>


            {/* BUTTONS */}

            <div className="buttons">

              <button onClick={() => handleComplete(t.id)}>
                {t.completed ? "Undo" : "Complete"}
              </button>

              <button onClick={() => handleEdit(t)}>
                Edit
              </button>

              <button onClick={() => handleDelete(t.id)}>
                Delete
              </button>

            </div>

          </li>

        ))}

      </ul>

    </div>
  );
}

export default App;
