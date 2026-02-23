import { configureStore } from "@reduxjs/toolkit";
import foodsclice from "./sclice"
const stores=configureStore({
    // 
    reducer:{
      sclice1:foodsclice,
    }
})

export default stores;