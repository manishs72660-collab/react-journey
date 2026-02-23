import React from "react";
import ReactDom from "react-dom/client"

export default function Increment({count,setcount}){
    return(
        <>
          {/* <h1>second count{count}</h1> */}
          <button onClick={()=>setcount(count+1)}>Increment</button>
        </>
    )
}