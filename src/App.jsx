import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


function App() {
 import React, { useEffect, useState } from "react";

export default function App() { const [users, setUsers] = useState([]); const [loading, setLoading] = useState(true);

// Fetch data from API when component mounts useEffect(() => { fetch("https://jsonplaceholder.typicode.com/users") .then((response) => response.json()) .then((data) => { setUsers(data); setLoading(false); }) .catch((error) => { console.error("Error fetching data:", error); setLoading(false); }); }, []);

return ( <div style={{ textAlign: "center", marginTop: "50px" }}>
 /* (user1){ 
  "userId":"1",
  "id":"7",
  "title":"Great but easy",
  "body":"pain pleases some thing that life \n great for whom were no oneoften/n inded repel expect to because \n have to follow them those but which",
  }
  user2{
    userId:"1",
    "id":9,
    "title":"all times and accusers dont know thw right to pain",
    "body":"the mind is connected to the right pain \n because \n come but as which or to us\his or that or provide pleasure but pleasure".
  }*/
  return(
    <>
    <h2>Quotes App</h2>
    <input name="enter your text" placeholder='Enter the quote or something'></input>
    <button>"Generate Quote"</button>
    <p>
      {
        "Quote1: great but easy"
      }
      <br></br>
      {
        "Quote2:all times and accusers do not know the right to pain"

      }
    </p>
    </>
  )
}

export default App
