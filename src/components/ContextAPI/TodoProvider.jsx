import { createContext, useContext, useEffect, useState } from "react";

const TodoContext = createContext();

export const TodoProvider = ({ children }) => {
  const [todoItems, setTodoItems] = useState(() => {
    const saved = localStorage.getItem("contextTodos");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("contextTodos", JSON.stringify(todoItems));
  }, [todoItems]);

  const addTodo = (name, date) => {
    if (!name.trim() || !date) return;

    const newTodo = {
      id: Date.now(),
      name,
      date,
    };

    setTodoItems((prev) => [...prev, newTodo]);
  };

  const deleteTodo = (id) => {
    setTodoItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <TodoContext.Provider
      value={{ todoItems, addTodo, deleteTodo }}
    >
      {children}
    </TodoContext.Provider>
  );
};

// custom hook
export const useTodo = () => useContext(TodoContext);