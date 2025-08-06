import { UserContext } from "./UserContext";


export const ProviderUser = ({children}) => {
    const informations = {name: "Carmen", surname: "Quispe Soca", age: 21, city: "Huamanga"};
  return (
    <UserContext value={informations}>
        {children}

    </UserContext>
  )
}

