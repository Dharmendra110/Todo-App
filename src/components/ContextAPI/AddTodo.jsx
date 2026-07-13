import { useState } from "react";
import { useTodo } from "./TodoProvider";

const AddTodo = () => {
  const { addTodo } = useTodo();

  const [name, setName] = useState("");
  const [date, setDate] = useState("");

  const handleAdd = () => {
    addTodo(name, date);
    setName("");
    setDate("");
  };

  return (
    <div style={{ display: "flex" }}>
      <input
        type="text"
        value={name}
        placeholder="Enter Todo"
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <button onClick={handleAdd}>Add</button>
    </div>
  );
};

export default AddTodo;
