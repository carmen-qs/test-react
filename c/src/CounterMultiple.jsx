
import { useState } from "react";
export const CounterMultiple = () => {
  const [contadorA, setContadorA] = useState(0);
  const [contadorB, setContadorB] = useState(0);

  return (
    <div>
      <h3>Contador A: {contadorA}</h3>
      <button onClick={() => setContadorA(contadorA + 1)}>+1 A</button>

      <h3>Contador B: {contadorB}</h3>
      <button onClick={() => setContadorB(contadorB + 1)}>+1 B</button>
    </div>
  );
}

