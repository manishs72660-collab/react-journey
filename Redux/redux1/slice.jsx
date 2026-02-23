import React from "react";
import { createSlice } from "@reduxjs/toolkit";

const reactsclice1=createSlice({
    name:"slice1",
    initialState:{count:0},
    reducers:{
        Increment:(state)=>{state.count=state.count+1},
        Decrement:(state)=>{state.count=state.count-1},
        Reset:(state)=>{state.count=0}
    }
})

export const{Increment,Decrement,Reset}=reactsclice1.actions;

export default reactsclice1.reducer;