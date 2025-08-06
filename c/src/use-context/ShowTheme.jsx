import { useContext } from "react"
import { ThemeContext } from "./ThemeContext"


export const ShowTheme = () => {
  const {theme} = useContext(ThemeContext);
  return (
    <>
      <h3>Theme current: {theme} </h3>
    </>
  )
}

