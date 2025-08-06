import { useEffect, useRef } from "react";


 export const AutoFocusInput = () => {
  const inputRef = useRef(null);
  useEffect(() => {
    inputRef.current.focus();

  }, []);
  
  return (
    <>
      <h1>AutoFocusInput</h1>
      <h2>Enter your name: </h2>
      <input 
        type="text" 
        placeholder="Write here..."
        ref={inputRef}/>
    </>
  )
}

