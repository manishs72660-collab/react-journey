import React from "react";
import ReactDom from "react-dom/client"
import Counting from "./Counting";
import { Provider } from "react-redux";
import Stores from "./Store";
function App(){
    return(
        <>
        <Provider store={Stores}>
        <Counting/>
        </Provider>
        </>
    )
}
ReactDom.createRoot(document.getElementById("root")).render(<App/>);