import axios from "axios";
import { useEffect, useState } from "react";

function Task5() {
  const [obj, setObj] = useState({ error: "", loading: true, data: [] });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          "https://jsonplaceholder.typicode.com/users",
        );

        setObj({ error: "", loading: false, data: response.data });
      } catch (err) {
        setObj({ error: err.message, loading: false, data: [] });
      }
    };

    fetchData();
  }, []);

  if (obj.loading) return "Loading";

  return (
    <>
      {obj.data.length > 0 && obj.data.map((user) => <div>{user.name}</div>)}
      {obj.error && <div>{obj.error}</div>}
    </>
  );
}
export default Task5;
