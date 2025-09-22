import React from "react";
import Person from "./Person";

class Teacher extends Person {
  displayInfo() {
    const { name, age, subject } = this.props;
    return `Teacher - Name: ${name}, Age: ${age}, Subject: ${subject}`;
  }

  render() {
    return <p>{this.displayInfo()}</p>;
  }
}

export default Teacher;