import { useContext } from "react"
import { ThemeContext } from "./ThemeContext"


export const ButtonChangeTheme = () => {
  const {changeTheme} = useContext(ThemeContext);
  return (
    <>
    
      <button onClick={changeTheme}>change theme</button>
    </>
  )
}

