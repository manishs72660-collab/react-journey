import { createSlice } from "@reduxjs/toolkit";

const reactsclice1=createSlice({
    name:"sclice1",
    initialState:{count:0},
    reducers:{
        Increment:(state)=>{state.count=state.count+1},
        Decrement:(state)=>{state.count=state.count-1},
        Couston:((state,actions)=>{state.count=state.count+actions.payload})
    }
})


export default reactsclice1.reducer;

export const{Increment,Decrement,Couston} = reactsclice1.actions;