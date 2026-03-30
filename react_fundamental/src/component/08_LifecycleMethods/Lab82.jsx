import React, { Component } from "react";

class Lab82 extends Component {
  constructor() {
    super();
    this.state = {
      count: 0,
    };
  }

  componentDidUpdate(prevProps, prevState) {
    console.log("Component Updated!");
  }

  componentWillUnmount() {
    console.log("Component is being removed (Unmounted)");
  }

  render() {
    return (
      <div>
        <h2>Count: {this.state.count}</h2>
        <button
          onClick={() =>
            this.setState({ count: this.state.count + 1 })
          }
        >
          Increase
        </button>
      </div>
    );
  }
}

export default Lab82;