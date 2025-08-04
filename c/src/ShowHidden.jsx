import { useState } from "react";


export const ShowHidden = () => {
  const [show, setShow] = useState(true);

    

  return (
    <>
    <h1>Show or Hidden</h1>
    <button onClick={() =>setShow(!show)}>{show ? 'Hidden': 'Show'} message</button>
    <div>
      {show && <p>Hello, my name is Carmen. I am 21 years old. I live in Humanga city.</p>}
      
    </div>

    </>

  );

}

