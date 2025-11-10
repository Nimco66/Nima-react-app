import { useState } from "react";

function Counter() {
  // Declare a state variable "count" and its updater "setCount"
  const [count, setCount] = useState(0);

  return (
    <div style={{ backgroundColor: "yellow" }}>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Increase</button>
      <button onClick={() => setCount(count + 1)}>Decrease</button>
    </div>
  );
}

export default Counter;
