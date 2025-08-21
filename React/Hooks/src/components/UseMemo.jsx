import React, { useState } from 'react'

const UseMemo = () => {
    const [inputNumber, setInputNumber] = useState(0)
    const [count, setCount] = useState(0)
    const [sum, setSum] = useState(0)

    const changeInp = async(e) =>{
        setInputNumber(e.target.value)
    }
    const calcu = async(count) =>{
        setCount(count+1);
        let summ = inputNumber + count 
        setSum(summ)
    }




  return (
    <div className=' p-4 gap-4 flex flex-col justify-center items-center' >
        <input className='border' type="text" name="" id="" value={inputNumber} onChange={(e)=> changeInp(e)} />
       <p className=' flex'> Sum is {sum}</p>
        <button className=' border px-2 rounded-lg' onClick={()=>calcu(count)}>Counter {count} </button>
    </div>
  )
}

export default UseMemo