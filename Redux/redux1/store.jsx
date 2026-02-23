import React from "react";
import { configureStore } from "@reduxjs/toolkit";
import reactsclice1 from "./slice"
const Stores=configureStore({
    reducer:{
        slice1:reactsclice1,
    }
})

export default Stores;