import React from "react";
import HomeButton from "../Button";
import TodoList from "./TodoList"
import TodoForm from "./TodoForm";

const ReduxTodo = () => {
  return (
    <div>
      <HomeButton />
      <h1>Rudux Todo App</h1>
      <TodoForm/>
      <TodoList/>
      

    </div>
  );
};

export default ReduxTodo;
