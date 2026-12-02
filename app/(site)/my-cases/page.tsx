"use client";

import { useEffect, useState } from "react";
import { psApiOrigin } from "@/lib/sso";

interface Case {
  caseNumber: string;
  subject?: string;
  status?: string;
  origin?: string;
  updatedOn?: string;
  closed?: boolean;
}

// Set before sending the user to log in, so a session the API still rejects shows an error instead of looping.
const LOGIN_TRIED = "myCasesLoginTried";

export default function MyCasesPage() {
  const [cases, setCases] = useState<Case[]>();
  const [error, setError] = useState("");

  useEffect(() => {
    const api = psApiOrigin(window.location.href);
    fetch(`${api}/api/cases?include-closed=true`, { credentials: "include" })
      .then(async (res) => {
        if (res.status === 401) {
          if (sessionStorage.getItem(LOGIN_TRIED)) {
            throw new Error("Still not logged in after returning from login.")
            return
          };
          sessionStorage.setItem(LOGIN_TRIED, "1");
          return;
        }
        if (!res.ok) throw new Error(`Cases API returned ${res.status}.`);
        sessionStorage.removeItem(LOGIN_TRIED);
        setCases(await res.json());
      })
      .catch((e: Error) => {
        sessionStorage.removeItem(LOGIN_TRIED);
        setError(e.message);
      });
  }, []);

  return (
    <main id="main" className="container">
      <h1>My Cases</h1>
      {error && <p role="alert">Could not load your cases. {error}</p>}
      {!error && !cases && <p>Loading…</p>}
      {cases?.length === 0 && <p>You have no cases.</p>}
      {cases && cases.length > 0 && (
        <table className="table">
          <thead>
            <tr>
              <th>Case</th>
              <th>Subject</th>
              <th>Status</th>
              <th>Type</th>
              <th>Updated</th>
            </tr>
          </thead>
          <tbody>
            {cases.map((c) => (
              <tr key={c.caseNumber}>
                <td>{c.caseNumber}</td>
                <td>{c.subject}</td>
                <td>{c.closed ? "Closed" : c.status}</td>
                <td>{c.origin}</td>
                <td>{c.updatedOn}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </main>
  );
}
