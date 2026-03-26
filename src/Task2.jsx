import { useEffect, useState } from "react";

function Task2() {
  const [text, setText] = useState("");

  useEffect(() => {
    document.title = text ? text : "React App";
  }, [text]);

  return (
    <div>
      <h2>Titlu</h2>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
    </div>
  );
}
export default Task2;
