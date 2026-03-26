import { useEffect } from "react";

function Task1() {
  useEffect(() => {
    console.log("Componenta s-a montat!");

    return () => {
      console.log("Componenta s-a demontat!");
    };
  }, []);
  return (
    <>
      <h3>Bun venit!</h3>
    </>
  );
}
export default Task1;
