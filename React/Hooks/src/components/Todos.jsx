import React, { useEffect, useState } from 'react'
import Todo from './Todo'

const Todos = () => {
    const [todo, setTodo] = useState    ([]);
    useEffect(()=>{
       const getTodo = async () => {
        const res =await fetch('https://dummyjson.com/todos?limit=10&skip=10') 
        const data = await res.json();
        console.log(data.todos);
        setTodo(data.todos)

       }
       getTodo()

    }, [])
  return (
    <div className=' flex justify-center items-center p-4 gap-4  flex-col'>
        <h1 className=' font-bold text-4xl'>Todos</h1>
        <div>{todo.map( todo => <Todo key={todo.id} todo={todo}/>)}
    </div>
    </div>
  )
}

export default Todos