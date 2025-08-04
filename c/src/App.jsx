import { useState } from 'react'

import './App.css'



export function App() {
  const [count, setCount] = useState(0);

  // const decrement = () =>{
  //   if(count > 0){

  //     setCount(count-1);
  //   } 
  // }

  return (
    <>
      <h1>Counter {count} </h1>
      <button onClick={() => setCount(count + 1)}>+1</button>
      <button onClick={() => setCount(count-1)} disabled={count === 0} >-1</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </>
  )
}

