import React, { Component } from 'react'

export default class StateEx extends Component {
  constructor(props){
    super(props);
    this.state={
      count:0,
      countColor:"gray"
    }
  }
  handleIncrement=()=>{
    this.setState({count:this.state.count+1,
      countColor:"green"
    });
  }
  handleDecrement=()=>{
    if (this.state.count>0){
        this.setState({count:this.state.count-1,countColor:"red"})
    }
  }
  handleReset=()=>{
    this.setState({count:0,countColor:"gray"})
  }
  render() {
    return (
      <div className="card" >
        <h1 className="title">Counter Application</h1>
        <p className="subtitle">Keep track of your numbers</p>
        <h2 className="count-label">Current Count</h2>
        <div className="count-display" style={{ color: this.state.countColor }}>
          {this.state.count}
        </div>
        <div className="button-group">
          <button className="increment" onClick={this.handleIncrement}>
            + Increment
          </button>
          <button className="decrement" onClick={this.handleDecrement}>
            - Decrement
          </button>
          <button className="reset" onClick={this.handleReset}>
            ↻ Reset
          </button>
        </div>
      </div>
    )
  }
}

