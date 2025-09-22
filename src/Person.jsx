import React from "react";

class Person extends React.Component {
  displayInfo() {
    const { name, age } = this.props;
    return `Name: ${name}, Age: ${age}`;
  }

  render() {
    return <p>{this.displayInfo()}</p>;
  }
}

export default Person;