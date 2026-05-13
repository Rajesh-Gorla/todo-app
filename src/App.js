import React, { useState, useEffect } from "react";
import "./App.css";

function App() {

  // =========================================
  // STATE VARIABLES
  // =========================================

  // Stores current input task
  const [task, setTask] = useState("");

  // Stores all tasks
  const [tasks, setTasks] = useState([]);

  // Used for editing existing task
  const [editId, setEditId] = useState(null);

  // Used for filtering tasks
  const [filter, setFilter] = useState("all");


  
  // =========================================
// LOAD TASKS FROM LOCAL STORAGE
// =========================================

useEffect(() => {

  const savedTasks = localStorage.getItem("tasks");

  // If tasks exist in browser storage
  if (savedTasks) {

    // Convert string back to array
    setTasks(JSON.parse(savedTasks));
  }

}, []);


// =========================================
// SAVE TASKS TO LOCAL STORAGE
// =========================================

useEffect(() => {

  // Convert tasks array into string
  localStorage.setItem(
    "tasks",
    JSON.stringify(tasks)
  );

}, [tasks]);


  
  // ADD NEW TASK
  // =========================================

  const handleAddTask = () => {

    // Prevent empty task
    if (task.trim() === "") {
      return;
    }

    // =====================================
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

    } else {

      // =====================================
      // CREATE NEW TASK
      // =====================================

      const newTask = {
        id: Date.now(),
        text: task,
        completed: false
      };

      // Add task into array
      setTasks([...tasks, newTask]);
    }

    // Clear input field
    setTask("");
  };


  // =========================================
  // DELETE TASK
  // =========================================

  const handleDelete = (id) => {

    // Remove selected task
    const updatedTasks = tasks.filter((t) => t.id !== id);

    setTasks(updatedTasks);
  };


  // =========================================
  // EDIT TASK
  // =========================================

  const handleEdit = (task) => {

    // Put task text into input field
    setTask(task.text);

    // Store task id for update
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

    // Show completed tasks only
    if (filter === "completed") {
      return t.completed;
    }

    // Show pending tasks only
    if (filter === "pending") {
      return !t.completed;
    }

    // Show all tasks
    return true;
  });


  // =========================================
  // USER INTERFACE (UI)
  // =========================================

  return (

    <div className="container">

      {/* =====================================
          APPLICATION TITLE
      ===================================== */}

      <h1>Todo Application</h1>


      {/* =====================================
          INPUT SECTION
      ===================================== */}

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


      {/* =====================================
          FILTER BUTTONS
      ===================================== */}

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


      {/* =====================================
          TASK LIST SECTION
      ===================================== */}

      <ul className="task-list">

        {filteredTasks.map((t) => (

          <li
            key={t.id}
            className={t.completed ? "completed" : ""}
          >

            {/* TASK NAME */}

            <span>{t.text}</span>


            {/* =================================
                ACTION BUTTONS
            ================================= */}

            <div className="buttons">

              {/* COMPLETE BUTTON */}

              <button onClick={() => handleComplete(t.id)}>
                {t.completed ? "Undo" : "Complete"}
              </button>


              {/* EDIT BUTTON */}

              <button onClick={() => handleEdit(t)}>
                Edit
              </button>


              {/* DELETE BUTTON */}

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