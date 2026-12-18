import { createSlice, nanoid } from "@reduxjs/toolkit";

const todoSlice = createSlice({
    name: 'todos',
    initialState: { items: [] },
    reducers: {
        addTodo: {
            reducer(state, action) {
                state.items.push(action.payload)
            },
            prepare(text) {
                return { payload: {id: nanoid(), text}}
            },
        },
        updateTodo(state, action) {
            const todo = state.items.find((item) => item.id === action.payload.id)
            if(todo) todo.text = action.payload.text;
        },
        deleteTodo(state, action) {
            state.items = state.items.filter((item) => item.id !== action.payload)
        },
    },
});

export const { addTodo, updateTodo, deleteTodo } = todoSlice.actions;
export default todoSlice.reducer;