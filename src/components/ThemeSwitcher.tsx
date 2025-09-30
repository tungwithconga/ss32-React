import React from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../redux/store";
import { toggleTheme } from "../redux/themeSlice";

const ThemeSwitcher = () => {
  const darkMode = useSelector((state: RootState) => state.theme.darkMode);
  const dispatch = useDispatch();

  return (
    <div
      style={{
        backgroundColor: darkMode ? "black" : "white",
        color: darkMode ? "white" : "black",
        height: "200px",
        width: "300px",
        margin: "50px auto",
        textAlign: "center",
        padding: "20px",
        border: "1px solid gray",
      }}
    >
      <label>
        <input
          type="checkbox"
          checked={darkMode}
          onChange={() => dispatch(toggleTheme())}
        />
        {darkMode ? " Tối" : " Sáng"}
      </label>
    </div>
  );
};

export default ThemeSwitcher;
