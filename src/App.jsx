import { useDispatch, useSelector } from "react-redux"
import { add, substract } from "./assets/featuers/Todo/TodoSlice";


const App = () => {
    const count  = useSelector((state)=> state.counter.value)
    const dispatch = useDispatch();
  return (
    <>
    <div className="container">
        <h1>Counter App</h1>
        <h2>Count: {count}</h2>
        <button onClick={()=> dispatch(add())}>Add</button>
        <button onClick={()=> dispatch(substract())}>Substact</button>
    </div>
    </>
  )
}

export default App