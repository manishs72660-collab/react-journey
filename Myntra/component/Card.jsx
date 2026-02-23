import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import { useDispatch } from "react-redux";
import { Addcart,Removecart} from "../sclice";
function Card(props){
       const[isadd,setisadd]=useState(false);
       const distactch=useDispatch();
       function handleclick(){
        if(isadd){
            setisadd(false);
            distactch(Removecart());
        }else{
            setisadd(true);
            distactch(Addcart());
        }
       }
        return(
        <div style={{border:"2px solid black"}}>
            <img src={props.image} height="200px" width="200px"/>
            <div style={{textAlign:"center"}}>
                <h2>{props.name}</h2>
                <h1>{props.price} rupay</h1>
                <h2>shop now</h2>
                <button 
  className={`cart-btn ${isadd ? "remove-btn" : "add-btn"}`} 
  onClick={handleclick}
>
  {isadd ? "remove" : "add"}
</button>

            </div>
        </div>
    )

}

export default Card;