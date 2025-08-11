import React from "react";
import { createRoot } from "react-dom/client";

function getButtonText() {
  return "Hi there!";
}

const App = () => {
  const buttonText = "Hello World!";
  // const buttonText = 1234;
  // const buttonText = ["Hello", "World!"];
  // const buttonText = [1, 2, 3];
  const objectText = { text: "Hello" };

  const style = { backgroundColor: "red", color: "white" };

  return (
    <div>
      <label htmlFor="name" className="label">
        E-mail
      </label>
      <input id="name" type="text" />
      <button style={{ backgroundColor: "red", color: "white" }}>
        {getButtonText()}
      </button>
      <label htmlFor="name" className="label">
        E-mail
      </label>
      <input id="name" type="text" />
      <button style={style}>
        {buttonText}
        {/* {objectText.text} */}
      </button>
    </div>
  );
};

const root = createRoot(document.querySelector("#root"));
root.render(<App />);
