

import { NameContext } from "./NameContext";

export const ProviderName = ({children}) =>{
    const name = 'Lucy Carmen';
    return(
        <NameContext.Provider value={name}>
            {children}
        </NameContext.Provider>
    )

}

