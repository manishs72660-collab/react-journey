import React, { useState, useEffect } from "react";
import ReactDOM from "react-dom/client";

function App() {
  const [user, setUser] = useState([]);
  const [count,setcount] = useState(10);

  async function githubUser() {
    const response = await fetch(
      `https://api.github.com/users?per_page=${count}`
    );
    const data = await response.json();
    setUser(data);
  }

  useEffect(() => {
    githubUser();
  }, []);

  function Displaycard({ image, name }) {
    return (
      <div className="card">
        <img src={image} alt={name} width="100" />
        <h3>{name}</h3>
      </div>
    );
  }

  return (
    <>
      <div className="heading">
        <h1 id="heading">Github User</h1>
      </div>
    <div>
        <input type="text" name="" id="" placeholder="enter number..." onChange={(e)=>{setcount(e.target.value)}}/>
        <button onClick={githubUser}>Fetch user</button>
    </div>
      <div className="card-container">
        {user.map((value) => (
          <Displaycard
            key={value.id}
            image={value.avatar_url}
            name={value.login}
          />
        ))}
      </div>
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);