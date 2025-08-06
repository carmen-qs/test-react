import { useContext } from "react"
import { NameContext } from "./NameContext"



export const ShowName = () => {
    const showNameChild = useContext(NameContext);
  return (
    <h2>Hello, {showNameChild} </h2>
  )
}

