import React from "react";
import { Outlet,Link } from "react-router";
export default function Footer(){
    return(
        <>
        <nav>
            <Link to="/Footer">Footer</Link>
            <Link to="Footer1">Footer1</Link>
            <Link to="Footer2">Footer2</Link>
        </nav>
        <h1>I Am Footer Page</h1>
        <Outlet></Outlet>
        </>
    )
}