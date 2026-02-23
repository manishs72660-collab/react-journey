import { createSlice } from "@reduxjs/toolkit";
const foodsclice1=createSlice({
    name:"sclice1",
    initialState:{count:0},
    reducers:{
        Addcart:(state)=>{state.count=state.count+1},
        Removecart:(state)=>{state.count=state.count-1}
    }
})

export default foodsclice1.reducer;

export const{Addcart,Removecart}= foodsclice1.actions;