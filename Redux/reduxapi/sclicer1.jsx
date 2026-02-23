import React from "react";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const fetchdata=createAsyncThunk(
    "coin/fetch",
    async(args,thunkApi)=>{
        try{
            const response=await fetch(`https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=${args}`);
            const data=response.json();
            return data;
        }catch(error){
           return rejectedWithValue(error.message);
        }
    }
)

const coinslice1=createSlice({
    name:"sclice1",
    initialState:{data:[],loading:false,error:null},
    reducers:{},
    extraReducers:(builder)=>{
        builder
        .addCase(fetchdata.pending,(state)=>{
            state.loading=true;
        })
        .addCase(fetchdata.fulfilled,(state,action)=>{
            state.data=action.payload;
            state.loading=false;
        })
        .addCase(fetchdata.rejected,(state,action)=>{
            state.error=action.payload;
        })
    }
})

export default coinslice1.reducer;

export{fetchdata};