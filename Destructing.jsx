import React from "react";

function Destructuring() {
  const person = { name: "Kosy", age: 19 };
  const { name, age } = person;

  return (
    <div>
      <h2>Destructuring</h2>
      <p>Destructuring makes it easy to get values from objects or arrays.</p>
      <p>{name} is {age} years old</p>
    </div>
  );
}

export default Destructuring;