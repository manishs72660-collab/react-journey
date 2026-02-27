import React from "react";
import { Link } from "react-router";
export default function Header(){
    return(
        
        <>
        <nav>
        <Link to="/">Header</Link>
        <Link to="/Header1">Header1</Link>
        <Link to="/Footer">Footer1</Link>
        </nav>
        <h1>I am header page</h1>
        </>
    )
}