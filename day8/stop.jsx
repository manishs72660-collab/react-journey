import React,{useState,useEffect,useMemo,useRef} from "react";
import ReactDom from "react-dom/client"


function App(){
   const[time,settime]=useState(0);
   const timereference=useRef(null);
   const[isrunning,setisrunning]=useState(false);
function start(){
    if(!isrunning)
    timereference.current=(setInterval(()=>{
        settime(pretime=>pretime+1)
     },500)
    )
    setisrunning(true);
}

function stop(){
    if(isrunning)
    clearInterval(timereference.current);
    timereference.current=null;
    setisrunning(false);
}

function reset(){
    if(isrunning)
    clearInterval(timereference.current);
    timereference.current=null;
    settime(0);
    

    setisrunning(false);
}

return (
        <>
        <h1>StopWatch: {time}</h1>
        <button onClick={()=>start()}>Start</button>
        <button onClick={()=>stop()}>Stop</button>
        <button onClick={()=>reset()}>Reset</button>
        </>
    )
}

const root=ReactDom.createRoot(document.getElementById("root")).render(<App/>);