import React from "react";

function ArrowFunctions() {
  const multiply = (x, y) => x * y;
  const result = multiply(4, 5);

  return (
    <div>
      <h2>Arrow Functions</h2>
      <p>Arrow functions are a short way to write functions.</p>
      <p>4 × 5 = {result}</p>
    </div>
  );
}

export default ArrowFunctions;