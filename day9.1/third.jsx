import React, { useContext } from "react";
import Globalcontext from "./global";
function Third(){
    const {count,Setcount} = useContext(Globalcontext);
    console.log(count);
    return(
        <>
        <h1>thirdpage {count}</h1>
        <button onClick={()=>{Setcount(count+1)}}>increment</button>
        </>
    )
}

export default Third;