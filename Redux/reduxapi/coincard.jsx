import React, { useEffect } from "react"
import { fetchdata } from "./sclicer1";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import Coin from "./coin";
function Coincard(){
     
  const dispatch=useDispatch();
  const {data,loading,error}=useSelector((state)=>state.sclice1);

  useEffect(()=>{
    dispatch(fetchdata(20));
  },[])


  if(loading){
    return <h1>data is loading</h1>
  }
  if(error){
    return <h1>error ocuured in loading</h1>
  }

  return(
    <>
    <div style={{display:"flex", flexWrap:"wrap"}}>
      <h1>Cripto Currency Data</h1>
      {data.map((value)=><Coin key={value.id} coin={value}></Coin>)}
    </div>
    </>
  )

}

export default Coincard;