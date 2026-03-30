import React from 'react'

const Lab6 = () => {
    const fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes"];

    // ✅ Task 2: Users with unique IDs
    const users = [
      { id: 1, name: "Manthan", age: 24 },
      { id: 2, name: "Juhi", age: 23 },
      { id: 3, name: "Rahul", age: 26 },
      { id: 4, name: "Priya", age: 22 },
    ];
  
    return (
      <div className="container mt-4">
  
        <h3>🍎 Fruit List</h3>
        <ul className="list-group mb-4">
          {fruits.map((fruit, index) => (
            <li key={index} className="list-group-item">
              {fruit}
            </li>
          ))}
        </ul>
  
        <h3>👨‍💻 User List</h3>
        <ul className="list-group">
          {users.map((user) => (
            <li key={user.id} className="list-group-item">
              {user.name} - Age: {user.age}
            </li>
          ))}
        </ul>
  
      </div>
    )
}

export default Lab6