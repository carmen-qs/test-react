import { useMemo } from "react";


export const PairLists = ({numbers}) => {
  const pairNumbers = useMemo(() => {
    console.log("Filtering even numbers...");
    return  numbers.filter((n) => n % 2 === 0);
    
  }, [numbers]);
  return (
    <div>
      <h3>Even Numbers</h3>
      <ul>
        {pairNumbers.slice(0, 10).map((n,i) =>(
          <li key={i}>{n} </li>

        ))}
      </ul>
    </div>
  )
}
