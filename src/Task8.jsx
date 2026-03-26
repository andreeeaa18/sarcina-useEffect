import { useEffect, useState } from "react";

function Task8() {
  const [esteOnline, setEsteOnline] = useState(true);

  useEffect(() => {
    function handleOnline() {
      setEsteOnline(true);
    }
    function handleOffline() {
      setEsteOnline(false);
    }

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  return (
    <div>
      <h2>Statut Internet</h2>
      <div style={{ color: esteOnline ? "green" : "red" }}>
        {esteOnline ? "Esti conectat la internet" : "Esti deconectat"}
      </div>
    </div>
  );
}

export default Task8;
