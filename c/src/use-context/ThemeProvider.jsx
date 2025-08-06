import {  useState } from "react";
import { ThemeContext } from "./ThemeContext";


export const ThemeProvider = ({children}) => {
  const [theme, setTheme] = useState('light');

  const changeTheme = () =>{
    setTheme((prev) => (prev === 'light' ? 'dark': 'light'));
  }
  return (
    <>
      <ThemeContext.Provider value={{theme, changeTheme}}>
        {children}
      
      </ThemeContext.Provider>
    </>
  )
}

