import { useState } from "react";
import { addTodo } from "./store/action";
import { useDispatch } from "react-redux";


const TodoForm=()=>{
 const [item,setItem] = useState("");
 const [date,setDate] = useState("");
 const [error,setError] = useState("")

 const dispatch = useDispatch();

 const handleSubmit=(e)=>{
  e.preventDefault();

  if(item.trim()==="" || date === ""){
    setError("Please Enter Item and Date");
    return
  }

  const newTodo ={
    id:Date.now(),
    item,
    date,
  };
  dispatch(addTodo(newTodo))
  setItem("");
  setDate("")
  setError("")
 }

  return (
    <div>
    <form style={{display:"flex"}} onSubmit={handleSubmit}>
      <input type="text" placeholder="Enter item" value={item} onChange={(e)=>setItem(e.target.value)} />

      <input type="date" value={date} onChange={(e)=>setDate(e.target.value)} />

      <button type="submit">Add</button>
     
    </form>
     {error && <h2 style={{color:"red"}}>{error}</h2>}
    </div>
  )
}
export default TodoForm;