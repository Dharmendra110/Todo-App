import { useDispatch, useSelector } from "react-redux"
import { deleteTodo } from "./store/todoSlice";

const TodoList=()=>{

  const todos = useSelector((state)=>state.todos.list)
  const dispatch = useDispatch();

  return(
    <div>
      {todos.map((todo)=>(
        <div style={{display:"flex", justifyContent:"space-between", padding:"5px"}} >
         <h3>{todo.item} </h3> 
          <h3> {todo.date}</h3>

          <button onClick={()=>dispatch(deleteTodo(todo.id))}>Delete</button>
        </div>

      ))}
    </div>
  )

}
export default TodoList;