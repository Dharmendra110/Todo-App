import { useState, useEffect } from "react";
import HomeButton from "../Button";
import AddTodo from "./AddTodo";
import TodoItems from "./TodoItems";

const UseStateTodo = () => {
  //  Load from localStorage (Lazy Initialization)
  const [todoItems, setTodoItems] = useState(() => {
    const savedItems = localStorage.getItem("todoItems");
    return savedItems ? JSON.parse(savedItems) : [];
  });

  // Save to localStorage whenever todoItems change
  useEffect(() => {
    localStorage.setItem("todoItems", JSON.stringify(todoItems));
  }, [todoItems]);

  const handleNewItem = (itemName, itemDueDate) => {
    if(!itemName || !itemDueDate) return;

    const newItems = {
      id:Date.now(),
      name:itemName,
      dueDate:itemDueDate,
    };
   
    setTodoItems((prevItems)=>[...prevItems,newItems]);
  };

  const handleDeleteItem = (id) => {
     setTodoItems((prevItems)=>prevItems.filter((item)=>item.id !==id))
  };

  return (
    <>
      <HomeButton /> 

      {/* <div> */}
      <h1>UseState Todo App</h1>
      <AddTodo onNewItem={handleNewItem} />
      {todoItems.length === 0 && <h3>Welcome! Add Todo </h3>}
      <TodoItems todoItems={todoItems} onDeleteClick={handleDeleteItem} />
      {/* </div> */}
    </>
  );
};

export default UseStateTodo;
