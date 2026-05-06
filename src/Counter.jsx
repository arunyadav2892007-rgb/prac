import { useState } from "react";

export default function Counter() {
  
  const [count, setCount] = useState(0);

  
  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  const reset = () => setCount(0);

  return (
    <div style={styles.container}>
      <h1>React Counter App</h1>
      <h2>{count}</h2>

      <div style={styles.btnContainer}>
        <button onClick={increment}>Increment</button>
        <button onClick={decrement}>Decrement</button>
        <button onClick={reset}>Reset</button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "100px",
    fontFamily: "Arial"
  },
  btnContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "10px"
  }
};