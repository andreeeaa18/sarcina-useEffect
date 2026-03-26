import { useEffect, useState } from "react";

function Task4() {
  const [data, setData] = useState({
    latime: window.innerWidth,
    inaltime: window.innerHeight,
  });

  useEffect(() => {
    function handleResize() {
      setData({ latime: window.innerWidth, inaltime: window.innerHeight });
    }

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div>
      <div>Latime: {data.latime}px</div>
      <div>Inaltime: {data.inaltime}px</div>
    </div>
  );
}
export default Task4;
