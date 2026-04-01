
import React, { useState } from "react";
import axios from "axios";

export default function DatabaseDemo() {
  const [result, setResult] = useState("");

  const fetchData = async () => {
    const response = await axios.get("/api/transactions");
    setResult(JSON.stringify(response.data));
  };

  return (
    <div>
      <h2>Database Demo</h2>
      <button onClick={fetchData}>Load Data</button>
      <pre>{result}</pre>
    </div>
  );
}
