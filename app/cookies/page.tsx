"use client";

import { useState } from "react";
import { appendEvidenceEntry, buildSetCookie, shouldSendCookie } from "@/lib/securityLab";

export default function CookieLabPage() {
  const [lines, setLines] = useState<string[]>([]);

  const runDemo = () => {
    const strictCookie = buildSetCookie("sessionId", "abc123", {
      path: "/",
      httpOnly: true,
      secure: true,
      sameSite: "Strict",
      maxAgeSeconds: 1800
    });

    const laxCookie = buildSetCookie("sessionId", "def456", {
      path: "/",
      httpOnly: true,
      secure: true,
      sameSite: "Lax",
      maxAgeSeconds: 1800
    });

    const noneCookie = buildSetCookie("sessionId", "ghi789", {
      path: "/",
      httpOnly: true,
      secure: true,
      sameSite: "None",
      maxAgeSeconds: 1800
    });

    const strictCrossSitePost = shouldSendCookie({
      sameSite: "Strict",
      requestSite: "attacker.example",
      targetSite: "bank.example",
      method: "POST",
      topLevelNavigation: true
    });

    const laxCrossSiteGet = shouldSendCookie({
      sameSite: "Lax",
      requestSite: "news.example",
      targetSite: "bank.example",
      method: "GET",
      topLevelNavigation: true
    });

    const resultLines = [
      `Strict cookie: ${strictCookie}`,
      `Lax cookie: ${laxCookie}`,
      `None cookie: ${noneCookie}`,
      `Strict cross-site POST sends cookie: ${strictCrossSitePost}`,
      `Lax cross-site top-level GET sends cookie: ${laxCrossSiteGet}`
    ];

    setLines(resultLines);

    appendEvidenceEntry({
      section: "Cookies",
      observed: resultLines,
      verdict: strictCrossSitePost === false && laxCrossSiteGet === true ? "Pass" : "Fail"
    });
  };

  return (
    <main className="card">
      <h2>Cookie Security Attribute Lab</h2>
      <p>
        This run generates secure Set-Cookie examples and verifies SameSite behavior
        for common cross-site request cases.
      </p>
      <div className="grid" style={{ gap: 10 }}>
        <button className="action-btn" onClick={runDemo}>
          Run Cookie demo and save evidence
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
