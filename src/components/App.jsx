import React, { useState } from "react";

function App() {
  const [headingText, setHeadingText] = useState("hello");

  function clickHandling() {
    setHeadingText("Submitted"); // ✅ Correct usage
    console.log("Clicked");
  }

  return (
    <div className="container">
      <h1>{headingText}</h1>
      <input type="text" placeholder="What's your name?" />
      <button onClick={clickHandling}>Submit</button>
    </div>
  );
}

export default App;
