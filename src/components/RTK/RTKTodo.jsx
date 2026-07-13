import React from "react";
import HomeButton from "../Button";
import AddTodo from "./AddTodo";
import TodoList from "./TodoList";
const RTKTodo = () => {
  return (
    <div>
      <HomeButton />
      <h1>Redux ToolKit</h1>
      <AddTodo />
      <TodoList/>
    </div>
  );
};

export default RTKTodo;
