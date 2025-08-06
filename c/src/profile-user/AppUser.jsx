import { ProfileUser } from "./ProfileUser"
import { ProviderUser } from "./ProviderUser"



export const AppUser = () => {
  return (
    <ProviderUser>
        <ProfileUser/>
    </ProviderUser>
  )
}

