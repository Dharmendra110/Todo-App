import React from "react";
import HomeButton from "../Button";
import AddTodo from "./AddTodo"
import TodoItems from "./TodoItems"

const ContextAPITodo = () => {
  return (
    <div>
      <HomeButton />
      <h1>Context API Todo App</h1>

     <AddTodo/>
      <TodoItems/>


    </div>
  );
};

export default ContextAPITodo;
