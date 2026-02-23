import React,{useState,useEffect} from "react";
import ReactDom from "react-dom/client"

function App(){
    const[profile,setprofile]=useState([]);
    const[count,setcount]=useState(20);
    const[name,setname]=useState("");
    async function Githubuser(){
           const rand=Math.floor(Math.random()*10000);
           const response=await fetch(`https://api.github.com/users?since=${rand}&per_page=${count}`);
           const data=await response.json();
           setprofile(data);
    }
    function Displaycard(detail){
        return(
            <>
            <div className="card">
              <div className="imagecard">
                <img src={detail.image} alt="" />
              </div>
              <div>
                <p>Nmae:{detail.name}</p>
                <a href={detail.link}>ViewProfile</a>
              </div>
            </div>
            </>
        )
    }
    
function Search(name){
    const filterprofile=profile.filter((value)=>{
    return value.login==name;
    })
    setprofile(filterprofile);
}
// useEffect(()=>{
//     Search();
// },[name,setname])
useEffect(()=>{
    Githubuser();
},[])
    return(
        <>
        <div className="header">
            <h1 className="heading">Github User</h1>
        </div>
        <div>
           <input type="text"  placeholder="search here...." className="search" onChange={(e)=>{setname(e.target.value)}}/>
           <button className="but" onClick={()=>Search(name)}>Search</button>
           <input type="text" placeholder="enternumber here..." className="number" onChange={(e)=>{setcount(e.target.value)}}/>
           <button className="but" onClick={Githubuser}>Fetch</button>
        </div>
        <div className="card-container"> 
            {
                profile.map((value)=>(
                    <Displaycard
                    image={value.avatar_url}
                    name={value.login}
                    link={value.html_url}
                    />
                ))
            }
        </div>
        </>
    )
}

const root=ReactDom.createRoot(document.getElementById("root")).render(<App/>);