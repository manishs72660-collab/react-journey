import React,{useState,useEffect, useCallback} from "react";
import Reactdom from "react-dom/client"

function App(){
    const [password,setpassword]=useState("");
    const [lenth,setlenth]=useState(10)
    const [numberchanged,setnumberchanged]=useState(false);
    const [charchanged,setcharchanged]=useState(false);
    const [button,setbutton]=useState(false);

   const generatepassword=useCallback(()=>{
        let char="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
        const num="1234567890";
        const special="~`@$%^&*<?/";

       let pass="";
       if(numberchanged){
         char+=num; 
       }
       if(charchanged){
        char+=special;
       }
       
       for(let i=0;i<lenth;i++){
          const num=Math.floor(Math.random()*char.length);
          pass+=char[num];
       }
      setpassword(pass);
   },[lenth,numberchanged,charchanged,setbutton])
    useEffect(()=>{
         generatepassword();
    },[generatepassword])
    return(
        <>
        <div className="container">
            <h1>{password}</h1>
            <input type="range" min={5} max={20} value={lenth} onChange={(e)=>setlenth(e.target.value)}/>
            <label>lenth({lenth}) </label>
            <input type="checkbox" defaultChecked={numberchanged}  onChange={()=>setnumberchanged(!numberchanged)}/>
            <label >Addnumber</label>
            <input type="checkbox" defaultChecked={charchanged} onChange={()=>setcharchanged(!charchanged)}/>
            <label >Addchar</label>
           <div>
            <button style={{width:"100px"}} onClick={()=>setbutton(generatepassword)}>generate</button>
           </div>
        </div>
        </>
    )
}

const root=Reactdom.createRoot(document.getElementById("root")).render(<App/>);