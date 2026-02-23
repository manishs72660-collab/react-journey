import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Increment,Couston } from "./sclice2";
function Counting(){
    const count=useSelector((state)=>state.sclice1.count);
    const dispatch=useDispatch();
    const [number,setnumber]=useState("");

    function heandleclick(){
        dispatch(Couston(Number(number)));
    }
    return(
        <>
        <h1>count1 is {count}</h1>
        <button onClick={()=>{dispatch(Increment())}}>Increment1</button>
<br />
<br />
        <input type="number" value={number} onChange={(e)=>setnumber(e.target.value)} />
        <button onClick={heandleclick}>click</button>
        </>
    )
}
export default Counting;