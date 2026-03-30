import React,{useState} from 'react'

const Lab5 = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [age, setage] = useState(null)

  const handleToggle = () => {
    setIsLoggedIn(!isLoggedIn);
  };
  
  return (
    <div>
      <h2>{isLoggedIn ? "User Logged In" : "User Logged Out"}</h2>
      
      <button onClick={handleToggle}>
        {isLoggedIn ? "Logout" : "Login"}
      </button>

      <input type="text" placeholder='enter your age' onChange={(e) => setage(e.target.value)} />
      <h2>
        {age >= 18 
          ? "You are eligible to vote" 
          : "You are not eligible to vote"}
      </h2>
    </div>
  );

}

export default Lab5