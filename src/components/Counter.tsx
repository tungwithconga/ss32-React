import React from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "../redux/store";
import { increment, decrement } from "../redux/counterSlice";

const Counter: React.FC = () => {
  const count = useSelector((state: RootState) => state.counter.value);
  const dispatch = useDispatch<AppDispatch>();

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Counter: {count}</h1>
      <button
        onClick={() => dispatch(decrement())}
        style={{ marginRight: "10px" }}
      >
        -
      </button>
      <button onClick={() => dispatch(increment())}>+</button>
    </div>
  );
};

export default Counter;
