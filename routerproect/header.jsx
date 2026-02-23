import React from "react";
import { useNavigate } from "react-router";
export default function Header(){
    const navigate=useNavigate();
    const namearr=["manish","sushil","krishu","manishs72660-collab","singhji"];
    const rand=Math.floor(Math.random()*4)+1;
    function redirect(){
       navigate(`/Github/${namearr[rand]}`)
    }
    return(
        <>
        <button onClick={()=>redirect()}>First</button>
        <button onClick={()=>redirect()}>Second</button>
        <button onClick={()=>redirect()}>Third</button>
        <button onClick={()=>redirect()}>Fourth</button>
        <button onClick={()=>redirect()}>Fifth</button>
        <button onClick={()=>redirect()}>Sixth</button>
        </>
    )
}