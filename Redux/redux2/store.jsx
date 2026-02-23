import React from "react";
import { configureStore } from "@reduxjs/toolkit";
import reactsclice1 from "./sclice2"
import reactsclice2 from "./sclice1"
const stores=configureStore({
    reducer:{
        sclice1:reactsclice1,
        sclice2:reactsclice2,
    }
})

export default stores;
