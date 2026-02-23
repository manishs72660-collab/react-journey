import React,{useState,useEffect} from "react";
import { useParams } from "react-router";
function Github(){
    const[profile,setprofile]=useState(null);
    const {name}=useParams();
    console.log(name);
    async function fetchuser(){
        const response=await fetch(`https://api.github.com/users/${name}`);
        const data=await response.json();
        setprofile(data);
    }
useEffect(()=>{
    fetchuser();
},[]);
return(
    <>
    <h1>GitHUb Profile</h1>
    <div>
        <img src={profile?.avatar_url}></img>
        <h2>{profile?.login}</h2>
    </div>
    </>
)
}

export default Github;