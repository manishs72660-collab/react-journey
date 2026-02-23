import React,{useState} from "react";

export default function Decrement({count,setcount}){
    return(
        <>
          {/* <h1>second count{count}</h1> */}
          <button onClick={()=>setcount(count-1)}>Decrement</button>
        </>
    )
}
