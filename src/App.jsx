import React, { useState } from "react";   // ✅ React + useState
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import TaskForm from "./components/TaskForm";   // ✅ Form component
import TaskList from "./components/TaskList";   // ✅ List component
import './App.css';

function App() {
  // ✅ Theme state
  const [dark, setDark] = useState(false);
  const toggleTheme = () => setDark(prev => !prev);

  // ✅ Task state
  const [tasks, setTasks] = useState([]);

  // ✅ Task methods
  const addTask = (task) => setTasks([...tasks, task]);
  const deleteTask = (index) => setTasks(tasks.filter((_, i) => i !== index));
  const clearAll = () => setTasks([]);

  return (
    // ✅ Root div with theme classes
    <div className={`d-flex flex-column min-vh-100 ${dark ? "theme-dark" : "theme-light"}`}>
      <Navbar />

      {/* Theme toggle button */}
      <div className="container py-2 d-flex justify-content-end">
        <button className="btn btn-sm btn-outline-secondary" onClick={toggleTheme}>
          {dark ? "Light Theme" : "Dark Theme"}
        </button>
      </div>

      {/* Full-width content area */}
      <main className="container-fluid px-0 flex-grow-1 custom-header">
        {/* ✅ Form + List added */}
        <TaskForm onAddTask={addTask} />
        <TaskList tasks={tasks} onDeleteTask={deleteTask} onClearAll={clearAll} />
      </main>

      <Footer />
    </div>
  );
}

export default App;

