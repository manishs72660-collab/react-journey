import React,{useState} from "react";
import ReactDom from "react-dom/client"
import Increment from "./Increment";
import Decrement from "./Decrement"
function APP(){
    const[count,setcount]=useState(0); //this is called state lifting
    return(
    <>
    <h1>counter : {count}</h1>
    <Increment count={count} setcount={setcount}/>
    <Decrement count={count} setcount={setcount} />
    </>
    )
}

const root=ReactDom.createRoot(document.getElementById("root")).render(<APP/>);