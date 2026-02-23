import React, { useState } from "react";
import ReactDOM from "react-dom/client";

function App() {
  const [name, setname] = useState("");
  const [userdata, setuserdata] = useState(null);

  async function fetchdata() {
    if (!name) return;

    const response = await fetch(`https://api.github.com/users/${name}`);
    const data = await response.json();
    setuserdata(data);
  }

  return (
    <>
      <div id="inputbox">
        <h1>Find GitHub User</h1>

        <input
          type="text"
          placeholder="Search here..."
          onChange={(e) => setname(e.target.value)}
        />

        <button onClick={fetchdata}>Search</button>

        {userdata && userdata.avatar_url && (
          <div>
            <img src={userdata.avatar_url} alt="avatar" width="150" />
            <h1>Name: {userdata.name}</h1>
            <p>Username: {userdata.login}</p>
          </div>
        )}
      </div>
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
