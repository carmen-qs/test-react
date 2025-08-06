import { ThemeProvider } from "./ThemeProvider"
import { ShowTheme } from "./ShowTheme"
import { ButtonChangeTheme } from "./ButtonChangeTheme"


export const NewApp = () => {
  return (
    <ThemeProvider>
        <ShowTheme></ShowTheme>
        <ButtonChangeTheme></ButtonChangeTheme>
    </ThemeProvider>
  )
}

