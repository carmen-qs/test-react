import { generateNumbers } from './generateNumbers';
import { PairLists } from './PairLists';
import { useState } from 'react';

export const AppMemo = () => {
    const [counter, setCounter] = useState(0);
    const numbers = generateNumbers();
  return (
    <div>
        <h1>USEMEMO Ejemplo</h1>
        <button onClick={() => setCounter(counter +1)}>Increment counter: {counter} </button>
        <PairLists numbers={numbers}/>
    </div>
  )
}

