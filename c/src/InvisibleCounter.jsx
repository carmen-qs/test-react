import { useState, useEffect, useRef } from "react"


 export const InvisibleCounter = () => {
  const [show, setShow] = useState(0);
  const counterRef = useRef(0);

  useEffect(() => {
    const interval = setInterval(()=>{
      counterRef.current += 1;
      console.log("Contador actual: ", counterRef.current);
      

    }, 1000);
    return () => clearInterval(interval);
  
  
  }, []);

  const showValue = () =>{
    setShow(counterRef.current);
  }
  
  return (
    <>
      <h1>InvisibleCounter</h1>
      <hr />
      <h3>Visible value: {show} </h3>
      <button onClick={showValue}>Show current value</button>

    </>
  )
}

