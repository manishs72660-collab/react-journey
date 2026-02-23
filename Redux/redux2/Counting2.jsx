import React from "react";
import stores from "./store";
import { useDispatch, useSelector } from "react-redux";
import { Increment } from "./sclice1";
function Counting2(){
    const count=useSelector((state)=>state.sclice2.count)
    const dispatch=useDispatch();
    return(
        <>
        <h1>count2 is {count}</h1>
        <button onClick={()=>{dispatch(Increment())}}>Increment1</button>
        </>
    )
}
export default Counting2;