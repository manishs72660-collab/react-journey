import React,{useState,useEffect,useMemo,useRef} from "react";
import ReactDom from "react-dom/client"


function App(){
   const[count,setcount]=useState(0);
   let money=useRef(0);
//    console.log(money);

return (
        <>
        <h1>counter: {count}</h1>
        <button onClick={()=>setcount(count+1)}>Increment</button>
        <h1>MOney:{money.current}</h1>
        <button onClick={()=>{
            money.current=money.current+1;
            console.log(money.current);
        }}>increment</button>
        </>
    )
}

const root=ReactDom.createRoot(document.getElementById("root")).render(<App/>);