import { useEffect } from "react"


export const ShowMessage = () => {

  useEffect(() => {
    console.log("My first console message");
  }, [])
  
  return (
    <>
      <h1>ShowMessage</h1>
    </>
  )
}

