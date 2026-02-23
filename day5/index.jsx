import React,{useState,useEffect} from "react";
import Reactdom from "react-dom/client"
import App from "./app";
function Main(){
let [count,setcount]=useState(0)
return (
    <>
    <div>
        <h1>count is {count}</h1>
        <button onClick={()=>setcount(count+=1)}>Increment</button>
    </div>
    <App/>
    </>
)
}

const root=Reactdom.createRoot(document.getElementById("root")).render(<Main/>);