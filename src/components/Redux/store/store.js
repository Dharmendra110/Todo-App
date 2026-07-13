import { createStore } from "redux";
import todoReducer from "./reducer";

const reduxStore = createStore(todoReducer)

export default reduxStore;