import { useState } from 'react';
import './App.css';
import Litask from "./Litask";

function App() {
  const [tasks, setTasks] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const normalizedSearch = searchTerm.trim().toLowerCase();
  const filteredTasks = tasks
    .map((task, index) => ({ task, index }))
    .filter(({ task }) =>
      task.toLowerCase().includes(normalizedSearch)
    );

  const getValue = (e) => {
    e.preventDefault();
    const newTask = e.target[0].value.trim();
    if (!newTask) return; 
    
    setTasks((currentTasks) => [...currentTasks, newTask]);
    e.target[0].value = "";
  };


  const deleteTask = (indexToDelete) => {
    if (!window.confirm("Are you sure you want to delete this task?")) {
      return;
    }

    setTasks((currentTasks) =>
      currentTasks.filter((_, index) => index !== indexToDelete)
    );
  };

 
  const updateTask = (indexToUpdate, newText) => {
    setTasks((currentTasks) =>
      currentTasks.map((item, index) =>
        index === indexToUpdate ? newText : item
      )
    );
  };

 
  const clearAllTasks = () => {
    if (tasks.length === 0) return;
    if (!window.confirm("Are you sure you want to clear all tasks?")) {
      return;
    }

    setTasks([]);
  };

  return (
    <div className="container">
      <h1 className="heading">TODO (List your Goals)</h1>
      <form id="todoForm" onSubmit={getValue}>
        <input
          type="text"
          placeholder="Add a new task"
          id="todoInput"
        />
        <button id="submit">Add Task</button>
      </form>

      {searchTerm && filteredTasks.length === 0 && (
        <h3 id="taskNotFound">Task is not Found</h3>
      )}

      <div id="filterMainDive">
        <label htmlFor="filterInput">Search:</label>
        <input
          type="search"
          placeholder="Filter tasks"
          id="filterInput"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div id="todoListContainer">
        <ul id="todoUl">
          {filteredTasks.map(({ task, index }) => (
            <Litask
              key={`${index}-${task}`}
              task={task}
              index={index}
              deleteTask={deleteTask}
              updateTask={updateTask}
            />
          ))}
        </ul>
      </div>

      <div id="clearAllTasks">
        <button id="clearAll" onClick={clearAllTasks}>
          Clear All
        </button>
      </div>
    </div>
  );
}

export default App;
