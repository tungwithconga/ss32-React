import React from "react";
import Profile from "./components/Profile";
import ListUser from "./components/ListUser";
import ChangeState from "./components/ChangeState";
import Counter from "./components/Counter";
import RandomNumber from "./components/RandomNumber";
import ThemeSwitcher from "./components/ThemeSwitcher";

const App: React.FC = () => {
  return (
    <div>
      <Profile />
      <ListUser />
      <Counter/>
      <RandomNumber/>
      <ChangeState/>
      <ThemeSwitcher/>
    </div>
  );
};

export default App;
