import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Increment,Decrement,Reset} from "./slicer";
function Counting(){
    const count=useSelector((state)=>state.sclice.count);
    const despatch=useDispatch();
    return(
        <>
        <h1>count is {count}</h1>
        <button onClick={()=>{despatch(Increment())}}>Increment</button>
        <button onClick={()=>{despatch(Decrement())}}>Decrement</button>
        <button onClick={()=>{despatch(Reset())}}>Reset</button>
        </>
    )
}

export default Counting;