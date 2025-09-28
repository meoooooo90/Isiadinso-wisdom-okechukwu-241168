import React from "react";

function Variables() {
  let age = 20;
  const name = "Wizzy";

  return (
    <div>
      <h2>Variables</h2>
      <p>Variables store values in JavaScript.</p>
      <p>{name} is {age} years old</p>
    </div>
  );
}

export default Variables;