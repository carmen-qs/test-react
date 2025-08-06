
import { reducer } from "./reducer"
import { useReducer } from "react"

export const CounterReducer = () => {
  const [state, dispatch] = useReducer(reducer, {counter:0})
  return (
    <>
      <h1>CounterReducer</h1>
      <hr />
      <h3>Counter with the hook Reducer</h3>
      <p>Value: {state.counter} </p>
      <button onClick={() => dispatch({type: 'increment'})}>+1</button>
      <button onClick={() => dispatch({type: 'decrement'})}>-1</button>
      <button onClick={() => dispatch({type: 'reset'})}>Reset</button>
    </>
  )
}

