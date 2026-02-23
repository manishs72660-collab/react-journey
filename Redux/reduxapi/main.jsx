import React from "react";
import ReactDom from "react-dom/client"
import { Provider } from "react-redux";
import stores from "./store";
import Coincard from "./coincard"
function App(){
    return(
        <Provider store={stores}>
            <Coincard></Coincard>
        </Provider>
    )
}

ReactDom.createRoot(document.getElementById("root")).render(<App/>)