import { useState } from 'react'
import Todos from './components/Todos'
import TodoById from './components/TodoById';
import UseMemo from './components/UseMemo';

function App() {
  // const [count, setCount] = useState(1)


  // async function changeCount (e){
  //   console.log(e.target.value);
  //   setCount(e.target.value)
  // }
  

  return (
    <>
    {/* <Todos/> */}
    {/* <input type="Find Todo" max={200} min={1} name="" id="" value={count} onChange={(e)=> changeCount(e)} /> */}
    {/* <TodoById id={count}/> */}
    <UseMemo/>
    </>
  )
}

export default App
