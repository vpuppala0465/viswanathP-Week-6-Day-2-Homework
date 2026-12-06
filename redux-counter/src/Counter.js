import React from "react";
import { connect } from "react-redux";

class Counter extends React.Component {
  increment = () => {
    this.props.dispatch({ type: "INCREMENT" });
  };

  decrement = () => {
    this.props.dispatch({ type: "DECREMENT" });
  };

  reset = () => {
    this.props.dispatch({ type: "RESET" });
  };

  render() {
    return (
      <div className="m-3 d-inline-block">
        <h2>Counter</h2>
        <div className="bg-info p-3 pl-4 pr-5">
          <span className="border border-white text-white px-2 py-1 mr-3">
            {this.props.count}
          </span>
          <button className="btn btn-light btn-sm border border-dark py-0 px-1 mr-3" onClick={this.decrement}>-</button>
          <button className="btn btn-light btn-sm border border-dark py-0 px-1 mr-4" onClick={this.increment}>+</button>
          <button className="btn btn-light btn-sm border border-dark py-0 px-1" onClick={this.reset}>reset</button>
        </div>
      </div>
    );
  }
}

function mapStateToProps(state) {
  return {
    count: state.count
  };
}

export default connect(mapStateToProps)(Counter);
