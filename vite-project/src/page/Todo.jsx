import React, { useState } from 'react'

export default function Todo() {
    const [text, setText] = useState("")
    const [store, setStore] = useState([])

    const handleClick=()=>{
         if(text==="") return;
         setStore([...store, text])
         setText("")
    }

    const handleDelete=(id)=>{
         const res = store.filter((_,index)=> index !== id)
         setStore(res);
    }
  return (
    <div>
        <h1>TodoApp</h1>
        <input type="text" placeholder='enter todo' value={text} onChange={(e)=> setText(e.target.value)} />
        <button onClick={handleClick}>Add</button>
        <ul>
            {store.map((value,index)=>(
                <li key={index}>{value}
                <button onClick={()=> handleDelete(index)}>Delete</button>
                </li>
            ))}
        </ul>
    </div>
  )
}
