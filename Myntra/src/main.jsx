import React , {useState} from "react";
import ReactDOM from "react-dom/client";
import Header from "../component/Header";
import Card from "../component/Card";
import Footer from "../component/Footer";
import products from "../component/utlies/product";
import { Provider } from "react-redux";
import stores from "../store";
const data=[...products];
function App() {
    let [alldata]=useState(data);
    let [arr,setarr]=useState(data);
    function sorting(){
        const sortedarr=[...arr].sort((a,b)=>a.price-b.price);
        setarr(sortedarr);
        console.log(sortedarr);
    }

    function filterbycategory(category){
         const filtered = alldata.filter(
    item => item.category === category
  );
  setarr(filtered);
    }
   return(
    <>
    <Provider store={stores}>
    <Header/>
    <button className="sort" onClick={sorting}>Sort by price</button>
    <button className="sort" onClick={()=>filterbycategory("Top Wear")}>Topwear</button>
    <button className="sort" onClick={()=>filterbycategory("Bottom Wear")}>BottomWear</button>
    <button className="sort" onClick={()=>filterbycategory("Watch")} >Watch</button>
    <button className="sort" onClick={()=>setarr(alldata)}>All</button>
    <div className="card-conatiner">

     {arr.map((value,index)=>
     <Card
     image={value.img}
     key={index}
     price={value.price}
     />
    )} 

    </div>
    <Footer/>
    </Provider>
    </>
   )
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
