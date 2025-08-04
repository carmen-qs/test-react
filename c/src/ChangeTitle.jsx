import { useState, useEffect } from "react";


 export const ChangeTitle = () => {
  const [counter, setCounter] = useState(0);
  useEffect(() => {
    document.title = `N. Counter: ${counter}`;
  }, [counter]);
  
  return (
    <>
      <h1>ChangeTitle</h1>
      <hr/>
      <h2>Counter: {counter} </h2>
      <button onClick={() => setCounter(counter + 1)} >Incrementar</button>
    </>
  )
}

