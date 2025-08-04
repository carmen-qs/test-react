import { useState } from "react"

 export const ChangeColor = () => {
  const [light, setLight] = useState(true);

  const style = {
    backgroundColor: light ? '#d204a6ff' : '#b3e5fc',
    padding: '50px',
    // textAlign: 'center'
    
  };

  return (
    <>
      <div style={style}>

        <h1>ChangeColor</h1>
        <button onClick={() => setLight(!light)}>Change Color</button>
      </div>

    </>
  )
}

