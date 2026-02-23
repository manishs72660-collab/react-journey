import React, { useContext, useState } from "react";
import ReactDom from "react-dom/client"
import Second from "./second"
import Globalcontext from "./global";
import Fourth from "./fourth";
function App(){
    // const data=useContext(Globalcontext);

    const[count,Setcount]=useState(0);
    return(
        <>
        <Globalcontext.Provider value={{count,Setcount}}>
        <h1>hello {count}</h1>
        <Second/>
        </Globalcontext.Provider>
        <Fourth/>

        </>
    )
}

const root=ReactDom.createRoot(document.getElementById("root")).render(<App/>)