import React from "react";
import Student from "./Student";
import Teacher from "./Teacher";

export default function App() {
  return (
    <div style={{ padding: 20, fontFamily: "Arial, sans-serif" }}>
      <h1>Person Class Hierarchy</h1>
      <Student name="Alice" age={20} course="Computer Science" />
      <Teacher name="Mr. Smith" age={45} subject="Mathematics" />
    </div>
  );
}