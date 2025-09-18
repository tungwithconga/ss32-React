import React from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "../redux/store";
import { generateRandom } from "../redux/randomSlice";

const RandomNumber: React.FC = () => {
  const numbers = useSelector((state: RootState) => state.random.numbers);
  const dispatch = useDispatch<AppDispatch>();

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>[{numbers.join(", ")}]</h2>
      <button onClick={() => dispatch(generateRandom())}>
        Generate Random Number
      </button>
    </div>
  );
};

export default RandomNumber;
