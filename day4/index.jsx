import React ,{useState} from "react"
import Reactdom from "react-dom/client"

function Counter(){
    //let count=0;
    let [count,setcount]=useState(0);
    function Increment(){
        count+=1;
        console.log(count)
        setcount(count);
    }
    function Decrement(){
        count-=1;
        console.log(count)
        setcount(count)
    }
    function Reset(){
        count=0;
        setcount(count);
    }
    return (
        <div className="counter">
         <h1>Count is {count}</h1>
         <button onClick={Increment}>Increment</button>
         <button onClick={Decrement}>Decrement</button>
         <button onClick={Reset}>Reset</button>
        </div>
    )
}

Reactdom.createRoot(document.getElementById("root")).render(<Counter/>);