import React from "react";
import { configureStore } from "@reduxjs/toolkit";
import coinslice from "./sclicer1"
const stores=configureStore({
  reducer:{
      sclice1:coinslice,
  }
})

export default stores;