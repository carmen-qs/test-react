import { useState } from "react"

export const SaveText = () => {
  const [value, setValue] = useState('');

  const onChange = () =>{
    console.log(target);
    
  }
  return (
    <>
      <h1>SaveText</h1>
      <input 
        type="text" 
        placeholder="Write something here..." 
        value={value}
        onChange={(event) => setValue(event.target.value)} />
      <div> {value} </div>      
    
    </>

  )
}

