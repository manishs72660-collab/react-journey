import React,{useState,useEffect} from "react";
import Reactdom from "react-dom/client"


function App(){
   const [color,setcolor]=useState("black");
   useEffect(()=>{
      document.body.style.backgroundColor=color;
   },[color])
    return (
        <>
        <div className="container">
        <h1 style={{textAlign:"center"}}>Backgroundcolor Color Changer</h1>
        <button style={{backgroundColor:"red"}} onClick={()=>setcolor("red")}>Red</button>
        <button style={{backgroundColor:"blue"}} onClick={()=>setcolor("blue")}>blue</button>
        <button style={{backgroundColor:"white"}} onClick={()=>setcolor("white")}>white</button>
        <button style={{backgroundColor:"green"}} onClick={()=>setcolor("green")}>green</button>
        <button style={{backgroundColor:"pink"}} onClick={()=>setcolor("pink")}>pink</button>
        </div>
        </>
    )
}
export default React.memo(App);