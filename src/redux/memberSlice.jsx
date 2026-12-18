import { createSlice, nanoid } from "@reduxjs/toolkit";

const memberSlice = createSlice({
    name: 'members',
    initialState: { items: [] },
    reducers: {
        addMember: {
            reducer(state, action) {
                state.items.push(action.payload)
            },
            prepare(member) {
                return {payload: { id: nanoid(), ...member}};
            },
        },
        deleteMember(state, action) {
            state.items = state.items.filter((item) => item.id !== action.payload);
        },
    },
});

export const { addMember, deleteMember } = memberSlice.actions;
export default memberSlice.reducer;