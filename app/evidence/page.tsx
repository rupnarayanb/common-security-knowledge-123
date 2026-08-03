"use client";

import { useState } from "react";
import { clearEvidenceEntries, readEvidenceEntries } from "@/lib/securityLab";

export default function EvidencePage() {
  const [entries, setEntries] = useState(() => readEvidenceEntries());

  const clearAll = () => {
    clearEvidenceEntries();
    setEntries([]);
  };

  return (
    <main className="card">
      <h2>Evidence Recorder</h2>
      <p>
        Each demo can store observed output here with a timestamp and verdict. Use this
        page as your screenshot target for submission artifacts.
      </p>
      <div className="grid" style={{ gap: 12 }}>
        <button className="action-btn action-btn-secondary" onClick={clearAll}>
          Clear saved evidence
        </button>
        {entries.length === 0 ? (
          <p className="note">No evidence saved yet. Run demos from CSRF, XSS, and Cookies pages.</p>
        ) : (
          entries.map((entry) => (
            <article className="data-block" key={entry.id}>
              <code>
                {[
                  `section: ${entry.section}`,
                  `verdict: ${entry.verdict}`,
                  `recordedAt: ${entry.recordedAt}`,
                  "observed:",
                  ...entry.observed.map((line) => `- ${line}`)
                ].join("\n")}
              </code>
            </article>
          ))
        )}
      </div>
    </main>
  );
}
