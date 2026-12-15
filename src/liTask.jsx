import React, { useState } from 'react';
import "../src/App.css";

const Litask = ({ task, index, deleteTask, updateTask }) => {
  const [taskText, setTaskText] = useState(task || "");
  const [isEditing, setIsEditing] = useState(false);

  const handleUpdate = () => {
    const updatedText = taskText.trim();
    if (!updatedText) return;

    updateTask(index, updatedText);
    setTaskText(updatedText);
    setIsEditing(false);         
  };

  return (
    <li className="taskLi">
      <input
        className="taskInput"
        type="text"
        value={taskText}
        disabled={!isEditing}
        onChange={(e) => setTaskText(e.target.value)}
      />
      
      <button 
        className="singleItemDelete" 
        onClick={() => deleteTask(index)}
      >
        Delete
      </button>

      {!isEditing ? (
        <button className="editInput" onClick={() => setIsEditing(true)}>
          Edit
        </button>
      ) : (
        <button className="updateInput" onClick={handleUpdate}>
          Update
        </button>
      )}
    </li>
  );
};

export default Litask;
