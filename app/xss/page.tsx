"use client";

import { useState } from "react";
import { appendEvidenceEntry, escapeHtml } from "@/lib/securityLab";

export default function XssLabPage() {
  const [lines, setLines] = useState<string[]>([]);

  const runDemo = () => {
    const payload = "<img src=x onerror=alert('XSS')>";
    const unsafeInterpretation = payload;
    const safeEncoded = escapeHtml(payload);

    const resultLines = [
      `input payload: ${payload}`,
      `unsafe interpretation: ${unsafeInterpretation}`,
      `safe encoded output: ${safeEncoded}`,
      "verdict rule: encoded output should replace angle brackets with entities"
    ];

    setLines(resultLines);

    appendEvidenceEntry({
      section: "XSS",
      observed: resultLines,
      verdict: safeEncoded.includes("&lt;img") ? "Pass" : "Fail"
    });
  };

  return (
    <main className="card">
      <h2>XSS Output Encoding Simulation</h2>
      <p>
        This run compares raw untrusted input with encoded output. The focus is to show
        how output encoding turns executable-looking markup into safe text.
      </p>
      <div className="grid" style={{ gap: 10 }}>
        <button className="action-btn" onClick={runDemo}>
          Run XSS demo and save evidence
        </button>
        <div className="data-block">
          <code>
            {lines.length > 0
              ? lines.join("\n")
              : "No run yet. Click the button to generate observed output."}
          </code>
        </div>
      </div>
    </main>
  );
}
