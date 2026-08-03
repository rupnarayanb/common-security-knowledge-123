"use client";

import { useState } from "react";
import {
  appendEvidenceEntry,
  processTransferRequest,
  shouldSendCookie,
  type CookieRequestContext
} from "@/lib/securityLab";

export default function CsrfLabPage() {
  const [lines, setLines] = useState<string[]>([]);

  const runDemo = () => {
    const scenarios: CookieRequestContext[] = [
      {
        sameSite: "Strict",
        requestSite: "attacker.example",
        targetSite: "bank.example",
        method: "POST",
        topLevelNavigation: true
      },
      {
        sameSite: "Lax",
        requestSite: "news.example",
        targetSite: "bank.example",
        method: "GET",
        topLevelNavigation: true
      },
      {
        sameSite: "Lax",
        requestSite: "attacker.example",
        targetSite: "bank.example",
        method: "POST",
        topLevelNavigation: true
      }
    ];

    const cookieLines = scenarios.map((scenario) => {
      const sent = shouldSendCookie(scenario);
      return `${scenario.sameSite} ${scenario.method} from ${scenario.requestSite}: cookie sent = ${sent}`;
    });

    const expectedToken = "token-42";
    const forged = processTransferRequest({
      hasSessionCookie: true,
      csrfTokenFromClient: undefined,
      expectedCsrfToken: expectedToken
    });
    const valid = processTransferRequest({
      hasSessionCookie: true,
      csrfTokenFromClient: "token-42",
      expectedCsrfToken: expectedToken
    });

    const resultLines = [
      ...cookieLines,
      `forged request: ${forged.reason}`,
      `valid request: ${valid.reason}`
    ];

    setLines(resultLines);

    appendEvidenceEntry({
      section: "CSRF",
      observed: resultLines,
      verdict: forged.ok === false && valid.ok === true ? "Pass" : "Fail"
    });
  };

  return (
    <main className="card">
      <h2>CSRF Attack and Defense Simulation</h2>
      <p>
        This run models cookie transmission rules and a server-side CSRF token check.
        It demonstrates that forged cross-site requests fail when token validation is
        enforced.
      </p>
      <div className="grid" style={{ gap: 10 }}>
        <button className="action-btn" onClick={runDemo}>
          Run CSRF demo and save evidence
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
