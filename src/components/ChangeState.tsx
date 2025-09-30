import React from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../redux/store";
import { changeCompany } from "../redux/companySlice";

const ChangeState = () => {
  const company = useSelector((state: RootState) => state.company.name);
  const dispatch = useDispatch();

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>{company}</h1>
      <button onClick={() => dispatch(changeCompany())}>Change state</button>
    </div>
  );
};

export default ChangeState;
