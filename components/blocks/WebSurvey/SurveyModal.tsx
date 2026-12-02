"use client";

import { useEffect, useState } from "react";
import "./web-survey.css";

const SURVEY = {
  url: "https://www.cvent.com/d/svqg7q?lang=en-US",
  probability: 25,
  expireDays: 30,
  storageKey: "web-survey",
};

export function SurveyModal({ message, yes, no }: { message?: string; yes?: string; no?: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const until = Number(localStorage.getItem(SURVEY.storageKey) ?? 0);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (until < Date.now() && Math.random() * 100 < SURVEY.probability) setOpen(true);
    } catch {
    }
  }, []);

  const close = (takeSurvey: boolean) => {
    if (takeSurvey) window.open(SURVEY.url, "atvi-survey", "width=375,height=785");
    try {
      localStorage.setItem(SURVEY.storageKey, String(Date.now() + SURVEY.expireDays * 86_400_000));
    } catch {
    }
    setOpen(false);
  };

  if (!open || !message) return null;
  return (
    <div className="web-survey">
      <div id="askForSurvey" style={{ display: "block" }}>
        <div className="overlay"></div>
        <div className="atvimodal" role="dialog" aria-modal="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="https://support.activision.com/content/dam/atvi/global/studio-logos/activision-logo-black.png" alt="Activision" />
          <div dangerouslySetInnerHTML={{ __html: message }} />
          <div className="buttons-outer">
            <a className="buttons" href="#" id="surveyAccept" onClick={(e) => { e.preventDefault(); close(true); }}>{yes}</a>
            <a className="buttons" href="#" id="surveyDecline" onClick={(e) => { e.preventDefault(); close(false); }}>{no}</a>
          </div>
        </div>
      </div>
    </div>
  );
}
