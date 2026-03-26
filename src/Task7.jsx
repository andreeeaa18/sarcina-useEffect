import { useEffect, useState } from "react";

function Task7() {
  const [tara, setTara] = useState("Romania");
  const [orase, setOrase] = useState([]);
  const [orasSelectat, setOrasSelectat] = useState("");
  const [loading, setLoading] = useState(false);

  const orasePerTara = {
    Romania: ["Bucuresti", "Cluj-Napoca", "Timisoara", "Iasi"],
    Italia: ["Roma", "Milano", "Venetia", "Florenta"],
    Franta: ["Paris", "Lyon", "Marsilia", "Toulouse"],
  };

  useEffect(() => {
    setLoading(true);
    setOrasSelectat("");

    const timer = setTimeout(() => {
      setOrase(orasePerTara[tara]);
      setLoading(false);
    }, 1000);

    return () => {
      clearTimeout(timer);
    };
  }, [tara]);

  return (
    <div>
      <h2>Tara si Oras</h2>
      <div>
        <label>Tara: </label>
        <select value={tara} onChange={(e) => setTara(e.target.value)}>
          <option value="Romania">Romania</option>
          <option value="Italia">Italia</option>
          <option value="Franta">Franta</option>
        </select>
      </div>
      <div style={{ marginTop: "10px" }}>
        <label>Oras: </label>
        {!loading && (
          <select
            value={orasSelectat}
            onChange={(e) => setOrasSelectat(e.target.value)}
            disabled={loading}
          >
            <option value="">Selecteaza</option>
            {orase.map((oras) => (
              <option key={oras} value={oras}>
                {oras}
              </option>
            ))}
          </select>
        )}
        {loading && <span>Loading</span>}
      </div>
    </div>
  );
}

export default Task7;
