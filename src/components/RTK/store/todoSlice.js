import { createSlice } from "@reduxjs/toolkit";

//Load from localStorage

const loadTodos = () => {
  try {
    const data = localStorage.getItem("todos");
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

// save to localStorage
const saveTodos = (todos) => {
  localStorage.setItem("todos", JSON.stringify(todos));
};

const initialState = {
  list: loadTodos(),
};

const todoSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {
    addTodo: (state, action) => {
      state.list.push(action.payload);
      saveTodos(state.list);
    },

    deleteTodo: (state, action) => {
      state.list = state.list.filter((todo) => todo.id !== action.payload);
      saveTodos(state.list);
    },
  },
});

export const {addTodo,deleteTodo} = todoSlice.actions;
export default todoSlice;
