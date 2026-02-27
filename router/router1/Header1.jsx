import React from "react";
import { Outlet ,Link} from "react-router";
export default function Header1(){
    return(
        <>
        <nav>
            <Link to="/Header1">Header1</Link>
            <Link to="Header2">Header2</Link>
        </nav>
        <h1>I am header1 page</h1>
        <Outlet></Outlet>
        </>
    )
}