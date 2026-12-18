import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "../redux/todoSlice"
import memberReducer from "../redux/memberSlice"
import counterReducer from "../redux/counterSlice"

export const store = configureStore({
    reducer: {
        todos: todoReducer,
        members: memberReducer,
        counter: counterReducer,
    }
});