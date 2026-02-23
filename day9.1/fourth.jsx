import React, { useContext } from "react";
import Globalcontext from "./global";
function Fourth(){
    const data=useContext(Globalcontext);
    return(
        <>
        <h1>fourthpage {data}</h1>
        </>
    )
}

export default Fourth;