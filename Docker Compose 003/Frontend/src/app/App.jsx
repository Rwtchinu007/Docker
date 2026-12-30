import { useState,useEffect } from "react";
import React from "react";
import "./App.css";
import axios from "axios";

const App = () => {
  const[user,setUsers] = useState([]);
  useEffect(()=>{
    axios.get("/api/users")
    .then((response)=>{
      setUsers(response.data);
    })
  }, []);

  return <div className="app">
    <h1>Users List Example</h1>
    <ul>
      {user.map((user)=>(
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  </div>;
};

export default App;
