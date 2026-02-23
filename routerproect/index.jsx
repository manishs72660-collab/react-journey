import React from "react";
import ReactDom from "react-dom/client"
import { BrowserRouter,Routes,Route } from "react-router";
import Github from "./github";
import Header from "./header";
function App(){

    return(
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Header/>}></Route>
        <Route path="/Github/:name" element={<Github/>}></Route>
      </Routes>
      </BrowserRouter>
    )
}

ReactDom.createRoot(document.getElementById("root")).render(<App/>);