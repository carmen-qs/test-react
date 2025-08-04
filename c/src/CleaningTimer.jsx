import { useState , useEffect} from "react"


export const CleaningTimer = () => {
  const [counter, setCounter] = useState(0);
  useEffect(() => {
    const interval = setInterval(() =>{
      setCounter((prev) => prev + 1);

    }, 1000);
    return  () => clearInterval(interval);

  }, []);
  
  



  return (
    <>
      <h1>CleaningTimer</h1>
      <hr />
      <h3> Counter: {counter} </h3>
      {/* <button onClick={() =>setCounter(counter + 1)}>Incrementar</button> */}
    </>
  )
};

