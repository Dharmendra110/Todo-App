import { useTodo } from "./TodoProvider";
import TodoItem from "./TodoItem";

const TodoItems = () => {
  const { todoItems } = useTodo();

  if (todoItems.length === 0) {
    return <h3>No Todos Yet !</h3>;
  }

  return (
    <div>
      {todoItems.map((item) => (
        <TodoItem key={item.id} item={item} />
      ))}
    </div>
  );
};

export default TodoItems;