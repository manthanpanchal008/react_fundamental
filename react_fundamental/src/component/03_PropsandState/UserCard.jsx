import React from 'react'
import "./UserCard.css";

function UserCard({ name, age, location }) {
  return (
    <div className="card">
      <h2 className="card-title">{name}</h2>
      <p className="card-text">Age: {age}</p>
      <p className="card-text">Location: {location}</p>
    </div>
  );
}

export default UserCard;