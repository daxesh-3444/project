import "./App.css";
import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import { incrementByAmount } from "./features/counter/counterSlice"; // ✅ Make sure this is correctly imported

function App() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();
  const [amount, setAmount] = useState(0); // ✅ You were using `amount` without declaring it

  function handleIncrementClick() {
    dispatch({ type: "counter/increment" });
  }

  function handleDecrementClick() {
    dispatch({ type: "counter/decrement" });
  }

  function handleResetClick() {
    dispatch({ type: "counter/reset" });
  }

  function handleIncAmountClick() {
    dispatch(incrementByAmount(Number(amount))); // ✅ Now this line is closed properly
  }

  return (
    <div className="container">
      <button className="btn btn-primary" onClick={handleIncrementClick}>
        +
      </button>
      <p>Count: {count}</p>
      <button className="btn btn-primary" onClick={handleDecrementClick}>
        -
      </button>
      <br />
      <br />
      <button className="btn btn-primary" onClick={handleResetClick}>
        Reset
      </button>
      <br />
      <br />

      <input
        type="number"
        value={amount}
        placeholder="Enter amount"
        onChange={(e) => setAmount(e.target.value)}
      />
      <br />
      <br />
      <button className="btn btn-primary" onClick={handleIncAmountClick}>
        Add Amount
      </button>
    </div>
  );
}

export default App;
