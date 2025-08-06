import { useState, useRef, useEffect } from "react"


export const SaveValue = () => {
  const [counter, setCounter] = useState(0);
  const previousValue = useRef(null);

  useEffect(() => {
    previousValue.current = counter;

  }, [counter]);
  
  return (
    <>
      <h1>SaveValue</h1>
      <hr />
      <h3>COUNTER</h3>
      <p>Current value: {counter} </p>
      <p>Previous value: {previousValue.current} </p>
      <button onClick={() => setCounter(counter + 1)}>Increment</button>
    </>
  )
}

