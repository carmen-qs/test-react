import { useState, useEffect } from "react";


export const ChangeUser = () => {

  const [userId, setUserId] = useState(1);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const getData = () =>{
      setTimeout(() => {
        const data = {
          1: {name: "Carmen", city: "Huamanga", age: 21 },
          2: {name: "Carlos", city: "Cusco", age: 25 },
          3: {name: "Luisa", city: "Lima", age: 29}
        }
        setData(data[userId]);
        setLoading(false);
        
      }, 1000);
    }
    getData();

  
    
  }, [userId]);


  const changeUser =() =>{
    setUserId((prevId) => (prevId % 3) + 1);
  };
  return (
    <>
      <h1>ChangeUser</h1>
      <hr />
      <h3>user #{userId} </h3>
      {loading ?  (<p>Loading informations</p>): (
        <div>
          <p><strong>Name: </strong> {data.name} </p>
          <p><strong>City: </strong> {data.city} </p>
          <p><strong>Age: </strong> {data.age} </p>
        </div>
      ) }


      <button onClick={changeUser}>Change User</button>
    </>
  )
}

