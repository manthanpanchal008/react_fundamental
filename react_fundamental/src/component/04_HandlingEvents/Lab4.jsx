import React, { useState } from 'react'

const Lab4 = () => {
    const [click, setclick] = useState("Not Clicked")
    const handleclick = () => {
        setclick("clicked")
    }
    const [inputValue, setInputValue] = useState("");
  const handleChange = (e) => {
    setInputValue(e.target.value);
  };
  return (
    <div>
        <h1> Props and State</h1>
        {click}
        <button onClick={handleclick}>Clickme</button>
    <br />
    <form>
    <input 
        type="text" 
        placeholder="Type something..." 
        onChange={handleChange} 
      />
      <p>You typed: {inputValue}</p>
    </form>
    </div>
  )
}

export default Lab4