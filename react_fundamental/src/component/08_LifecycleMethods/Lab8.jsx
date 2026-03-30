import React, { Component } from "react";

class Lab8 extends Component {
  constructor() {
    super();
    this.state = {
      users: [],
    };
  }

  componentDidMount() {
    // API call when component mounts
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        this.setState({ users: data });
      })
      .catch((err) => console.log(err));
  }

  render() {
    return (
      <div>
        <h2>User List</h2>
        <ul>
          {this.state.users.map((user) => (
            <li key={user.id}>
              {user.name} - {user.email}
            </li>
          ))}
        </ul>
      </div>
    );
  }
}

export default Lab8;