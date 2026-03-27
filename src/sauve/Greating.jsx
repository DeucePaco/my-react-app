import React from "react";

function Greating({ name = "Guest" }) {
  const person = {
    textAlign: "center",
  };

  return <h1 style={person}>Hello , How about you ? {name}</h1>;
}

export default Greating;