import { createSlice } from "@reduxjs/toolkit";

const reactsclice1=createSlice({
    name:"sclice2",
    initialState:{count:5},
    reducers:{
        Increment:(state)=>{state.count=state.count+5},
        Decrement:(state)=>{state.count=state.count-1}
    }
})

export default reactsclice1.reducer;

export const{Increment,Decrement} = reactsclice1.actions;