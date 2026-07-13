import { useDispatch, useSelector } from "react-redux"
import { deleteTodo } from "./store/action";




const TodoList=()=>{
  const todos = useSelector((state)=>state.todos);
  const dispatch = useDispatch(); 

  return(
    <div>
      {todos.map((todo)=>(
        <div key={todo.id} style={{display:"flex", gap:"165px", marginTop:"20px"}} >
          <span>{todo.item}</span>
          <span>{todo.date}</span>

          <button onClick={()=>dispatch(deleteTodo(todo.id))}>Delete</button>
        </div>
      ))}
    </div>
  )
}
export default TodoList;