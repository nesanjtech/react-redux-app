import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchUsers = createAsyncThunk(
    "users/fetchUsers",
     async(__, {rejectWithValue}) => {
        try {
            const response = await fetch("https://jsonplaceholder.typicode.com/users");
            if(!response.ok) {
                throw new Error("Failed to load Users")
            }

            const data = await response.json();
            return data;
        }catch(error) {
            return rejectWithValue(error.message);
        }
     }
);

const initialState = {
    users: [],
    error: null,
    loading: false,
    searchTerm: "",
};

const userSlice = createSlice({
    name: "users",
    initialState,
    reducers: {
        setSearchterm(state, action) {
            state.searchTerm = action.payload
        },
    },
    
    extraReducers: (builder) => {
        builder
        
        .addCase(fetchUsers.pending, (state) => {
            state.loading = true
            state.error = null
        })

        .addCase(fetchUsers.fulfilled, (state, action) => {
            state.loading = false
            state.users = action.payload
        })

        .addCase(fetchUsers.rejected, (state, action) => {
            state.loading = false,
            state.error = action.payload || "Something went wrong";
        })
    }
})

export const { setSearchterm } = userSlice.actions;
export default userSlice.reducer;