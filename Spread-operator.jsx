import React from "react";

function SpreadOperator() {
  const nums = [1, 2, 3];
  const moreNums = [...nums, 4, 5];

  return (
    <div>
      <h2>Spread Operator</h2>
      <p>The spread operator copies or expands arrays.</p>
      <p>{moreNums.join(", ")}</p>
    </div>
  );
}

export default SpreadOperator;