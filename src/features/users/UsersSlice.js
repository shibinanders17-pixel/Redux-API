// for get the API data in redux

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchUsers = createAsyncThunk(
    "user/fetchUsers",
    async()=>{
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        return await res.json();
    }
)

const initialState ={
    loading : false,
    users : [],
    error : ""
}

export const UserSlice = createSlice({
    name : "user",
    initialState,
    reducers : {},
    extraReducers : (builders)=>{
        builders.addCase(fetchUsers.pending, (state)=>{
            state.loading = true
        })
        .addCase(fetchUsers.fulfilled, (state, action)=>{
            state.loading = false,
            state.users = action.payload,
            state.error = ""
        })
        .addCase(fetchUsers.rejected, (state, action)=>{
            state.loading = true,
            state.users =[],
            state.error = action.error.message
        })
    }
})

export const {pending, fulfilled, rejected} = UserSlice.actions
export default UserSlice.reducer
