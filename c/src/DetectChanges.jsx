import { useState, useEffect } from "react"


export const DetectChanges = () => {
  const [text, setText] = useState('');

  useEffect(() => {
    console.log(`You wrote: ${text}`);
    
  }, [text])
  
  return (
    <>
      <h1>DetectChanges</h1>
      <input 
        type="text"
        placeholder="Write here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
         />
    </>

  )
}

