import { ADD_TODO, DELETE_TODO } from "./action";

// Load from LocalStorage

const loadTodos = () => {
  try{
    const data = localStorage.getItem("todos");
    return data ? JSON.parse(data) : [];
  } catch(error){
    return [];
  }
};

//Save to LocalStorage
const saveTodos = (todos) => {
  localStorage.setItem("todos", JSON.stringify(todos));
};

const initialState = {
  todos: loadTodos(),
};

const todoReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_TODO:
      const newTodos = [...state.todos, action.payload];
      saveTodos(newTodos);

      return { ...state, todos: newTodos };

    case DELETE_TODO:
      const filteredTodos = state.todos.filter(
        (todo) => todo.id !== action.payload,
      );

      saveTodos(filteredTodos);
      return {
        ...state,
        todos: filteredTodos,
      };
    default:
      return state;
  }
};
export default todoReducer;
