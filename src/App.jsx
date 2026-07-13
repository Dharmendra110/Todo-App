import "./App.css";
import { Routes, Route, useNavigate } from "react-router-dom";
import UseStateTodo from "./components/useState/UseStateTodo";
import ContextTodo from "./components/ContextAPI/ContextTodo";
import ReduxTodo from "./components/Redux/ReduxTodo";
import RTKTodo from "./components/RTK/RTKTodo";
import { TodoProvider } from "./components/ContextAPI/TodoProvider";
import { Provider } from "react-redux";
import reduxStore from "./components/Redux/store/store";
import RTKStore from "./components/RTK/store/store";

function App() {
  const navigate = useNavigate();

  function navigation(e) {
    const value = e.target.value;
    if (value) {
      navigate(`/${value}`); // Correct navigation
    }
  }

  return (
    <Routes>
      {/* Home Page */}
      <Route
        path="/"
        element={
          <>
            <h1>Todo App</h1>

            <label htmlFor="todo">Select Todo using: </label>
            <select id="todo" onChange={navigation}>
              <option value="">--Select--</option>
              <option value="usestate">UseState</option>
              <option value="context">Context API</option>
              <option value="redux">Redux</option>
              <option value="rtk">RTK</option>
            </select>
          </>
        }
      />

      {/* Component Pages */}
      <Route path="/usestate" element={<UseStateTodo />} />

      <Route
        path="/context"
        element={
          <TodoProvider>
            <ContextTodo />{" "}
          </TodoProvider>
        }
      />

      <Route
        path="/redux"
        element={
          <Provider store={reduxStore}>
            <ReduxTodo />{" "}
          </Provider>
        }
      />

      <Route
        path="/rtk"
        element={
          <Provider store={RTKStore}>
            <RTKTodo />
          </Provider>
        }
      />
    </Routes>
  );
}

export default App;
