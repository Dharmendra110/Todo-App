import { useTodo } from "./TodoProvider";

const TodoItem = ({ item }) => {
  const { deleteTodo } = useTodo();

  return (
    <div style={{ margin: "10px", marginTop:"20px" }}>
      <span>{item.name}</span>
      <span style={{ marginLeft: "50px" }}> {item.date}</span>
      <button
        style={{ marginLeft: "50px" }}
        onClick={() => deleteTodo(item.id)}
      >
        Delete
      </button>
    </div>
  );
};

export default TodoItem;
