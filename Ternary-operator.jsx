import React from "react";

function TernaryOperator() {
  const age = 18;
  const canVote = age >= 18 ? "Yes" : "No";

  return (
    <div>
      <h2>Ternary Operator</h2>
      <p>The ternary operator is a short if-else.</p>
      <p>Can vote? {canVote}</p>
    </div>
  );
}

export default TernaryOperator;