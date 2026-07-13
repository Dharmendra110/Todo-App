import React, { useState } from "react";

const AddTodo = ({onNewItem}) => {
  const [todoName, setTodoName] = useState("");
  const [dueDate, setDueDate] = useState("");

  const handleAddButtonClicked = () => {
    if(!todoName.trim() || !dueDate) return;

    onNewItem(todoName, dueDate);
    setDueDate("");
    setTodoName("");
  };

  return (
    <div>
      <div className="container">

        <input type="text" value={todoName} placeholder="Enter Todo Here" onChange={(e)=>setTodoName(e.target.value)} />

        <input type="date" value={dueDate} placeholder="Enter Todo Date" onChange={(e)=>setDueDate(e.target.value)} />

        <button type="button" onClick={handleAddButtonClicked}>Add</button>
      </div>
    </div>
  );
};

export default AddTodo;
