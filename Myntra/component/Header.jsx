import React from "react";
import ReactDOM from "react-dom/client";
import { useSelector } from "react-redux";
function Header(){
    // const count=0;
    const count=useSelector((state)=>state.sclice1.count);
    return (
    <div className="header">
  <div className="logo">
        <img src="https://i.pinimg.com/736x/c8/f1/23/c8f12357655a1e5617c8d53dea3a138d.jpg" alt="" height="65px" width="70px" />
    </div>
    <div id="options">
        <button className="opt">Man</button>
        <button className="opt">Woman</button>
        <button className="opt">Kids</button>
        <button className="opt">Genz</button>
        <button className="opt">Home</button>
    </div>
    <input type="text" placeholder="Search products and more.." className="search" />
    <div id="profile">
        <button className="pro">Profile</button>
        <button className="pro">Watchlist</button>
        <button className="pro">Bag ({count})</button>
    </div>
    </div>
    ) 
}
export default Header;