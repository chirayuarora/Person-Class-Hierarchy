import React from "react";
import Person from "./Person";

class Student extends Person {
  displayInfo() {
    const { name, age, course } = this.props;
    return `Student - Name: ${name}, Age: ${age}, Course: ${course}`;
  }

  render() {
    return <p>{this.displayInfo()}</p>;
  }
}

export default Student;