import React from "react";

function Classes() {
  class Student {
    constructor(name) {
      this.name = name;
    }
    greet() {
      return `Hello, my name is ${this.name}`;
    }
  }

  const student = new Student("Wizzy");

  return (
    <div>
      <h2>Classes</h2>
      <p>Classes are templates for creating objects with properties and methods.</p>
      <p>Example: {student.greet()}</p>
    </div>
  );
}

export default Classes;