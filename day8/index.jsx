import React,{useState,useEffect,useMemo} from "react";
import ReactDom from "react-dom/client"


function App(){
const[count,setcount]=useState(0);
const[number,setnumber]=useState("");
const[result,setresult]=useState(null);
function fibonacci(n){
    if(n<=1)
    return n;
    return fibonacci(n-1)+fibonacci(n-2);
}


//const result=useMemo(()=>fibonacci(number),[number])

useEffect(()=>{
    setresult(fibonacci(number));
},[number])

return (
        <>
        <h1>counter: {count}</h1>
        <button onClick={()=>setcount(count+1)}>Increment</button>
        <button onClick={()=>setcount(count-1)}>Decremtnt</button>
        <h1>Fibonacci:{result}</h1>
        <input type="text" onChange={(e)=>setnumber(e.target.value)}/>
        </>
    )
}

const root=ReactDom.createRoot(document.getElementById("root")).render(<App/>);