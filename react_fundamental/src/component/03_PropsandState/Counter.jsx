import { useState } from "react"
import React from 'react'

const Counter = () => {
    const [count, setcount] = useState(0)
  return (
    <div>
        <button onClick={()=> setcount(count-1)}>-</button>
        {count}
        <button onClick={()=> setcount(count+1)}>+</button>
        </div>
  )
}

export default Counter