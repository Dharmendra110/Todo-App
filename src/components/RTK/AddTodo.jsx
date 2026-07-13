import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "./store/todoSlice";

const AddTodo = () => {
  const [item, setItem] = useState("");
  const [date, setDate] = useState("");

  const dispatch = useDispatch();

  const handleAdd = () => {
    if (!item || !date) {
      alert("Please fill both fields");
      return;
    }
    dispatch(
      addTodo({
        id: Date.now(),
        item,
        date,
      }),
    );
    setItem("");
    setDate("");
  };

  return (
    <div style={{display:"flex"}}>
      <input
        type="text"
        placeholder="Add item here"
        value={item}
    
        onChange={(e) => setItem(e.target.value)}
      />

      <input type="date" value={date} onChange={(e)=>setDate(e.target.value)} />

      <button onClick={handleAdd}>Add</button>
    </div>
  );
};
export default AddTodo;
