import React from 'react'

const Todo = ({todo}) => {
  return (
    <div className=' flex justify-between gap-8 border'>
        <p>{todo.todo}</p>
        <button className='border'>{todo.completed ? "Done" : "Mark As  Done"}</button>
    </div>
  )
}

export default Todo