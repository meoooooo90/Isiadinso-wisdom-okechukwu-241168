import React from "react";

function greet(name) {
  return "Hello, " + name;
}

function Modules() {
  return (
    <div>
      <h2>Modules</h2>
      <p>Modules let us split code into different files.</p>
      <p>{greet("Wizzy")}</p>
    </div>
  );
}

export default Modules;