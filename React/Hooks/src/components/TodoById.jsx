import React, { useEffect, useState } from 'react'
import axios from "axios"

const TodoById = ({id}) => {
      const API = "https://dummyjson.com/todos/";
      const [todo, setTodo] = useState({})
      useEffect(()=>{
        const fetchingTodo = async()=>{
            const res = await axios(`https://dummyjson.com/todos/${id}`)
            const todo = res.data;
            console.log(todo);
            setTodo(todo)
            
        }

        fetchingTodo()
        
      }, [id])
  return (
    <div>
        {todo.todo}
    </div>
  )
}

export default TodoById