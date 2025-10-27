import React, { useState } from "react";
import type { FormEvent } from "react";


interface DPRResponse {
  message?: string;
  pdf_url?: string;
  excel_url?: string;
  [key: string]: any;
}

const App: React.FC = () => {
  const [title, setTitle] = useState<string>("");
  const [desc, setDesc] = useState<string>("");
  const [location, setLocation] = useState<string>("");
  const [result, setResult] = useState<DPRResponse | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const payload = { title, short_description: desc, location };

    try {
      const resp = await fetch("http://localhost:8000/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!resp.ok) {
        throw new Error(`Server error: ${resp.status}`);
      }

      const data = await resp.json();
      setResult(data);
    } catch (error) {
      console.error("Error generating DPR:", error);
      setResult({ message: "Failed to generate DPR. Check backend logs." });
    }
  };

  return (
    <div style={{ padding: 20, fontFamily: "sans-serif" }}>
      <h2>AI DPR Architect - Demo</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <input
            placeholder="Project title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{ display: "block", margin: "10px 0", width: "100%" }}
          />
        </div>

        <div>
          <textarea
            placeholder="Short description"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            style={{ display: "block", margin: "10px 0", width: "100%" }}
          />
        </div>

        <div>
          <input
            placeholder="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            style={{ display: "block", margin: "10px 0", width: "100%" }}
          />
        </div>

        <button type="submit">Generate DPR</button>
      </form>

      {result && (
        <div style={{ marginTop: 20 }}>
          <h3>Generated Response</h3>
          <pre>{JSON.stringify(result, null, 2)}</pre>

          {result.pdf_url && (
            <p>
              <a href={result.pdf_url} target="_blank" rel="noopener noreferrer">
                Download PDF
              </a>
            </p>
          )}

          {result.excel_url && (
            <p>
              <a href={result.excel_url} target="_blank" rel="noopener noreferrer">
                Download Excel
              </a>
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default App;
