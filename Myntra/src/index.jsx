import React , {useState} from "react";
import ReactDOM from "react-dom/client";
import Header from "../component/Header";
import Card from "../component/Card";
import Footer from "../component/Footer";
import products from "../component/utlies/product";
const data=[...products];
function App() {
  const [allData] = useState(data); // original data (never change)
const [Arr, SetA] = useState(data); // data shown on UI
  function Sorting() {
      const sortedArr = [...Arr].sort((a, b) => a.price - b.price);
      SetA(sortedArr);
  } 
function filterByCategory(category) {
  const filtered = allData.filter(
    item => item.category === category
  );
  SetA(filtered);
}

  return (
    <>
    <Header/>
    <button onClick={Sorting} className="sort">Sort by Price</button>
    <button onClick={() => filterByCategory("Top Wear")} className="sort">Top Wear</button>
<button onClick={() => filterByCategory("Bottom Wear")} className="sort">Bottom Wear</button>
<button onClick={() => filterByCategory("Watch")} className="sort">Watch</button>
<button onClick={() => SetA(allData)} className="sort">All</button>
   <div className="card-conatiner">
    {Arr.map((Value,index)=>
     <Card 
     image={Value.img}
     key={index}
     price={Value.price}
     />
    )}
    
   </div>
   <Footer/>
  </>
  )
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
