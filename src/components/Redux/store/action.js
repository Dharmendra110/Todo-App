
export const ADD_TODO = "ADD_TOOD";
export const DELETE_TODO= "DELETE_TODO";

export const addTodo=(todo)=>{
  return{
    type:ADD_TODO,
    payload:todo,
  }
}

export const deleteTodo=(id)=>{
  return{
    type:DELETE_TODO,
    payload:id
  }
}