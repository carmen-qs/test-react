import { useContext } from "react"
import { UserContext } from "./UserContext"


export const ProfileUser = () => {
    const user = useContext(UserContext);
  return (
    <>
      <h3> User profile:  </h3>
      <p>Name: {user.name} </p>
      <p>Surname: {user.surname} </p>
      <p>Age: {user.age} </p>
      <p>City: {user.city} </p>
    </>
  )
}

