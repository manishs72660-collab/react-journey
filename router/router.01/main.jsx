import React from "react";
import ReactDom from "react-dom/client"
import { BrowserRouter,Route,Routes,Link } from "react-router";
import Github from "./Github";
import First from "./first";
function App(){
    return(
       <BrowserRouter>
       <Routes>
        <Route path="/" element={<First/>}></Route>
        <Route path="/Github/:name" element={<Github/>}></Route>
       </Routes>
       </BrowserRouter>
    )
}

ReactDom.createRoot(document.getElementById("root")).render(<App/>);