import React, { Component } from 'react';
import './App.css';

// BUG 1: Missing props validation
class UserCard extends Component {
  render() {
    return (
      <div className="user-card">
        <h2>{this.props.name}</h2>
        <p>Age: {this.props.age}</p>
        <p>Role: {this.props.role}</p> {/* BUG 2: role is undefined */}
      </div>
    );
  }
}

class Counter extends Component {
  constructor(props) {
    super(props);
    this.state = {
      count: 0,
      user: { name: 'Alice', loggedIn: true }
    };
  }

  // BUG 3: setState not using functional update
  increment = () => {
    this.setState({ count: this.state.count + 1 });
    
    // BUG 4: Direct state mutation (anti-pattern)
    this.state.user.name = 'Bob';
  };

  render() {
    return (
      <div>
        <h3>Count: {this.state.count}</h3>
        <button onClick={this.increment}>Increment</button>
        <p>User: {this.state.user.name}</p>
      </div>
    );
  }
}

class App extends Component {
  render() {
    return (
      <div className="App" style={{ padding: '20px' }}>
        <h1>Debug Practice App</h1>
        
        {/* BUG 5: Missing prop (role) */}
        <UserCard name="John" age={25} />
        
        <Counter />
      </div>
    );
  }
}

export default App;