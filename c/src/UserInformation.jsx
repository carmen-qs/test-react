
import { useEffect, useState } from "react";

export const UserInformation = () => {
  const [user, setUser] = useState();
  const [loading, setLoading] = useState(true)

  useEffect(() => {

    const getUser = () =>{
      setTimeout(() => {
        const dataUser = {
          name: 'Carmen',
          city: 'Huamanga', 
          age: 21,
        }

        setUser(dataUser);
        setLoading(false);
      }, 2000);

    };
    getUser();
    
  }, [])
  
  return (
    
    <>
      <h1>User Information</h1>
      {loading ? 
       ( <p>Loading user data...</p> ): 
        (<div>
          <p><strong>Name: </strong> {user.name} </p>
          <p><strong>City: </strong> {user.city} </p>
          <p><strong>Age: </strong> {user.age} </p>
        </div> )}
    </>
  )
}



