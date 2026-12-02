"use client";

import { useSearchParams } from "next/navigation";
import type { AemBlock } from "@/lib/types";
import "./privacy-error.css";

const PROVIDER_ERRORS: Record<string, "psn_error" | "xbox_error"> = { "219100": "psn_error", "219200": "xbox_error" };

export function PrivacyError({ block }: { block: AemBlock }) {
  const params = useSearchParams();
  const provider = PROVIDER_ERRORS[params.get("error_code") ?? ""];
  const caseNumber = params.get("r")?.replace(/\D/g, "");
  const show = (on: boolean) => (on ? " display" : "");
  return (
    <div className="privacy-error">
      <h2 className={`error-message general${show(!provider && !caseNumber)}`} {...block.$?.error_text}>{block.error_text}</h2>
      <h2 className={`error-message car${show(Boolean(caseNumber))}`} {...block.$?.cannot_submit_request_text}>{block.cannot_submit_request_text}</h2>
      <div className={`provider-error psn${show(provider === "psn_error")}`} dangerouslySetInnerHTML={{ __html: block.psn_error ?? "" }} />
      <div className={`provider-error xbl${show(provider === "xbox_error")}`} dangerouslySetInnerHTML={{ __html: block.xbox_error ?? "" }} />
      <div
        className={`provider-error car${show(Boolean(caseNumber))}`}
        dangerouslySetInnerHTML={{ __html: (block.car_error ?? "").replace("[[CASENUM]]", caseNumber ?? "") }}
      />
    </div>
  );
}
