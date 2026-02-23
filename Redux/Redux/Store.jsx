import { configureStore } from "@reduxjs/toolkit";
import reactsclice from "./slicer"
const Stores=configureStore({
    reducer:{
        sclice:reactsclice,
    }
})

export default Stores;