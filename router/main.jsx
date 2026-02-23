import React from "react";
import ReactDom from "react-dom/client"
import { BrowserRouter,Route,Routes,Link } from "react-router";
import Header from "./Header";
import Header1 from "./Header1";
import Header2 from "./Header2";
import Footer from "./Footer";
import Footer1 from "./Footer1";
import Footer2 from "./Footer2";
function App(){
    return(
        <>
        <BrowserRouter>
        {/* <nav>
        <Link to="/">Header</Link>
        <Link to="/Header1">Header1</Link>
        </nav> */}
        <Routes>
            <Route path="/" element={<Header/>}></Route>
            <Route path="/Header1" element={<Header1/>}>
            <Route path="Header2" element={<Header2></Header2>}></Route>
            </Route>
            <Route path="/Footer" element={<Footer/>}>
            <Route path="Footer1" element={<Footer1/>}></Route>
            <Route path="Footer2" element={<Footer2/>}></Route>
            </Route>
            {/* <Route path="/Body" element={<Body/>}></Route>
            <Route path="/Footer" element={<Footer/>}></Route> */}
        </Routes>
        </BrowserRouter>
        </>
    )
}
const root=ReactDom.createRoot(document.getElementById("root")).render(<App/>);