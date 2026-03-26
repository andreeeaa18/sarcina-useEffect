import { useState } from "react";
import Task1 from "./Task1";
import Task3 from "./Task3";
import Task4 from "./Task4";
import Task5 from "./Task5";
import Task2 from "./Task2";
import Task6 from "./Task6";
import Task7 from "./Task7";
import Task8 from "./Task8";
import "./App.css";

function App() {
  const [isDisplayed, setIsDisplayed] = useState(false);

  function toggle() {
    setIsDisplayed(!isDisplayed);
  }

  return (
    <>
      <button onClick={toggle}>Click</button>
      {isDisplayed ? <Task1 /> : ""}
      <hr />
      <Task2 />
      <hr />
      {isDisplayed ? <Task3 /> : ""}
      <hr />
      <Task4 />
      <hr />
      <Task5 />
      <hr />
      <Task6 />
      <hr />
      <Task7 />
      <hr />
      <Task8 />
    </>
  );
}

export default App;
