import React from "react";
import Profile from "./components/Profile";
import ListUser from "./components/ListUser";

const App: React.FC = () => {
  return (
    <div>
      <Profile />
      <hr />
      <ListUser />
    </div>
  );
};

export default App;
