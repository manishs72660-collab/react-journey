import React from "react";
import ReactDom from "react-dom/client"
import Counting from "./Counting";
import { Provider } from "react-redux";
import Stores from "./store";
function App(){
    return(
       <Provider store={Stores}>
      <Counting></Counting>
       </Provider>
    )
}

ReactDom.createRoot(document.getElementById("root")).render(<App/>)