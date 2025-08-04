import { useState } from "react"

export const ChangeText = () => {
  const [change, setChange] = useState("Hello, Welcome to my page!!!");

  const changeText = () =>{
    if(change === "Hello, Welcome to my page!!!") {
      setChange("This page is for you");

    } else {
      setChange("Hello, Welcome to my page!!!");
    }
  }
  return (
    <>
      <h1>ChangeText</h1>
      <div>
        <p> {change} </p>  
        <button onClick={changeText}>Change text</button> 
        
      </div>
      
    </>
  )
}

