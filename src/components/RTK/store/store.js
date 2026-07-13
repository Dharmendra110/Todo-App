import { configureStore } from "@reduxjs/toolkit";
import todoSlice from "./todoSlice";

const RTKStore = configureStore({
  reducer: {
    todos: todoSlice.reducer,
  },
});

export default RTKStore;
