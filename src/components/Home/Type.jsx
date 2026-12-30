import React from "react";
import Typewriter from "typewriter-effect";
import data from "../../data.json";

function Type() {
  const roles = [
    data.personalInfo.currentRole,
    data.personalInfo.role,
    "MERN Stack Developer",
    "React.js Developer",
  ];

  return (
    <Typewriter
      options={{
        strings: roles,
        autoStart: true,
        loop: true,
        deleteSpeed: 50,
      }}
    />
  );
}

export default Type;
