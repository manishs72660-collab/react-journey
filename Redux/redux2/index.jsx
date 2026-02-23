import React from "react";
import ReactDom from "react-dom/client"
import Counting from "./Counting";
import Counting2 from "./Counting2";
import { Provider } from "react-redux";
import stores from "./store";
function App(){
    return(
        <>
        <Provider store={stores}>
        <Counting/>
       <Counting2/>
        </Provider>
        </>
    )
}

ReactDom.createRoot(document.getElementById("root")).render(<App/>);