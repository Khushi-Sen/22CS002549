import React, {useState, useEffect} from "react";
import axios from "axios";
import {log} from "./services/logger";
import { logRoles } from "@testing-library/dom";

function App() {
  cosnt [logRoles, setLogs] = useState([]);

  const fetchLogs = async() =>{
    try {
      const res = await axios.get("http://localhost:5000/api/logs");
      setLogs(res.data);
    }catch (err) {
      console.error("failed to fetch logs;", err.message);

    }
  };

useEffect(() =>{
    fetchLogs();
  },[]);

  const handleFrontendError = async() => {
    await log("frontend", "error", "api", "Frontend API failed");
    fetchLogs();
  };


  const handleBackendInfo = async () => {
    await log("backend", "info", "controller", "Backend controller started");
    fetchLogs();
  };


  return (

    <div style={{ padding: "20px" }}>
      
      <h1>Logging Middleware Demo</h1>
      <button onClick={handleFrontendError}>Send Frontend Error Log</button>
      <button onClick={handleBackendInfo} style={{ marginLeft: "10px" }}>
        Send Backend Info Log
      </button>

      <h2>Logs</h2>
      <ul>
        {logs.map((l, idx) => (
          <li key={idx}>
            [{l.timestamp}] ({l.stack} - {l.level} - {l.package}) → {l.message}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;


