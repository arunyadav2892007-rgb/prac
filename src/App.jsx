import Counter from "./Counter";
import React from "react";
import Parent from "./Parent";
import { UserContext } from "./UserContext";





function App() {
  const userData = {
    name: "Arun",
    age: 21,
    course: "B.Tech CSE"
  };

  return (
    <UserContext.Provider value={userData}>

      <div>
        <h1>Context API Demo</h1>
        <Parent />
        <Counter/>
      </div>
    </UserContext.Provider>
  );
}

export default App;

  