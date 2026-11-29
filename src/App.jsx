import './App.css'

function App() {
  return (
    <>
      <div className="container">
        <h1 className="heading">TODO</h1>
        <form id="todoForm">
          <input
            type="text"
            placeholder="Add a new task"
            id="todoInput"
          />
          <button type="submit" id="submit">Add Task</button>
        </form>
        <h3 id="taskNotFound" style={{ display: 'none' }}>Task is not Found</h3>
        <div id="filterMainDive">
          <label htmlFor="filterInput">Search:</label>
          <input type="search" placeholder="Filter tasks" id="filterInput" />
        </div>
        <div id="todoListContainer">
          <ul id="todoUl"></ul>
        </div>
        <div id="clearAllTasks">
          <button type="button" id="clearAll">Clear All</button>
        </div>
      </div>
    </>
  )
}

export default App
