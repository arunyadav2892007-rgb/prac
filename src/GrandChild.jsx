import React, { useContext } from "react";
import { UserContext } from "./UserContext";

function GrandChild() {
  const user = useContext(UserContext);

  return (
    <div>
      <h4>GrandChild Component</h4>
      <p>Name: {user.name}</p>
      <p>Age: {user.age}</p>
      <p>Course: {user.course}</p>
    </div>
  );
}

export default GrandChild;