import React from "react";

function ArrayMethods() {
  const numbers = [1,2,3,4];
  const doubled = numbers.map(n => n * 2);

  return (
    <div>
      <h2>Array Methods</h2>
      <p>Array methods help to work with arrays.</p>
      <p>Doubled: {doubled.join(", ")}</p>
    </div>
  );
}

export default ArrayMethods;