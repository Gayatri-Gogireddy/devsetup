import React from "react";

import { useState } from "react";
import api from "../services/api";

export default function Dashboard() {
  const [repoUrl, setRepoUrl] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const runSetup = async () => {
    if (!repoUrl.trim()) {
      setError("Please enter a repository URL");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setOutput("🚀 Running setup...\n");

      const res = await api.post("/setup/run", {
        repoUrl,
      });

      // ✅ Safe response handling
      const result =
        res.data?.data ||
        res.data?.message ||
        JSON.stringify(res.data, null, 2);

      setOutput(`✅ Completed\n\n${result}`);
    } catch (err) {
      const message =
        err.response?.data?.message ||
        err.message ||
        "Something went wrong";

      setError(message);
      setOutput(`❌ Error:\n${message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h2>DevSetup CLI Runner</h2>

      {/* Input */}
      <input
        type="text"
        placeholder="Enter GitHub Repo URL"
        value={repoUrl}
        onChange={(e) => setRepoUrl(e.target.value)}
        style={{
          width: "400px",
          padding: "10px",
          border: "1px solid #ccc",
          borderRadius: "5px",
        }}
      />

      <br /><br />

      {/* Button */}
      <button
        onClick={runSetup}
        disabled={loading}
        style={{
          padding: "10px 20px",
          cursor: loading ? "not-allowed" : "pointer",
        }}
      >
        {loading ? "Running..." : "Run Setup"}
      </button>

      {/* Error */}
      {error && (
        <p style={{ color: "red", marginTop: "10px" }}>
          {error}
        </p>
      )}

      {/* Output */}
      <pre
        style={{
          marginTop: "20px",
          background: "#000",
          color: "#0f0",
          padding: "15px",
          minHeight: "200px",
          whiteSpace: "pre-wrap",
          borderRadius: "5px",
        }}
      >
        {output}
      </pre>
    </div>
  );
}