"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { privacyApi, type PrivacyCase } from "@/lib/privacy";
import type { AemBlock } from "@/lib/types";
import "./privacy-confirmation.css";

const SHORT: Record<PrivacyCase["type"], "sar" | "dpr" | "rtbf" | "ccpa"> = {
  SUBJECT_ACCESS: "sar",
  DATA_PORTABILITY: "dpr",
  RIGHT_TO_ERASURE: "rtbf",
  DO_NOT_SELL_PI: "ccpa",
};

const escapeHtml = (text: string) => text.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export function PrivacyConfirmation({ block, lang, paths }: { block: AemBlock; lang?: string; paths: { home: string } }) {
  const router = useRouter();
  const only = useSearchParams().get("r");
  const [cases, setCases] = useState<PrivacyCase[] | null>(null);
  const $ = block.$ ?? {};

  useEffect(() => {
    privacyApi<PrivacyCase[]>("/requests").then((list) => setCases(only ? list.filter((c) => c.caseNumber === only) : list), () => setCases([]));
  }, [only]);

  const printText = escapeHtml(block.print_text ?? "Print this page");
  const moreInfo = (block.more_info_text ?? "").replace("[[PRINTPAGE]]", `<a href="#" data-print>${printText}</a>`);

  return (
    <div className="privacy-confirmation">
      <div className="confirmation-container" id="pageData" lang={lang}>
        <h2
          className={`confirmation-header bold${cases === null ? "" : cases.length ? " requests-inc" : " no-requests"}`}
          data-header-no-requests={block.header_no_requests}
          data-header-requests-inc={block.header_thank_you}
        ></h2>
        <span className="case-container">
          {(cases ?? []).map((c) => {
            const short = SHORT[c.type];
            const status = short === "ccpa" ? "" : String(block[`${short}status_pending`] ?? "");
            return (
              <div key={c.caseNumber} className="case-display display">
                <div className={`case-header bold ${short}`}>
                  <div
                    className="case-header-title"
                    data-title-sar={block.case_header_sar}
                    data-title-dpr={block.case_header_dpr}
                    data-title-rtbf={block.case_header_rtbf}
                    data-title-ccpa={block.case_header_ccpa}
                  ></div>
                  <div className="case-number" id={c.caseNumber}>
                    {String(block.case_number_text ?? "Case # [[CASENUMBER]]").replace("[[CASENUMBER]]", c.caseNumber)}
                  </div>
                </div>
                <div className="case-body">
                  <div className="status-header display">
                    <div>
                      <span className="bold">{block.status_label}</span>{" "}
                      <span
                        className={`status-message ${short} ${c.status}`}
                        data-pending-sar={block.status_pending_sar}
                        data-pending-dpr={block.status_pending_dpr}
                        data-pending-rtbf={block.status_pending_rtbf}
                        data-pending-dnsmpi={block.status_pending_dnsmpi}
                      ></span>
                    </div>
                    <div>
                      <span className="bold">{block.request_date_label}</span>{" "}
                      <span className="request-date">{new Date(c.requestedOn).toLocaleDateString(lang)}</span>
                    </div>
                  </div>
                  {status ? (
                    <div className="status-body">
                      <span className={`${short}-status display`}>
                        <span
                          className={`${c.status} display`}
                          dangerouslySetInnerHTML={{ __html: status.replace("[[ITEMDATA]]", escapeHtml(c.itemData ?? "")) }}
                        />
                      </span>
                    </div>
                  ) : null}
                </div>
              </div>
            );
          })}
        </span>
        <span className="horizontal-divider"></span>
        <div className="hwc-container notify-status">
          <div className="hwc notify-email-container">
            <h3 {...$.notify_email_header}>{block.notify_email_header}</h3>
            <div dangerouslySetInnerHTML={{ __html: block.notify_email_content ?? "" }} />
            <input id="notifyEmail" className="email-input" type="email" placeholder={block.notify_email_input_placeholder} />
            <button id="notifyButton" type="button" disabled title="Not available in this demo">
              {block.notify_email_button}
            </button>
          </div>
          <span className="vertical-divider"><p>OR</p></span>
          <div className="hwc center-content">
            <div dangerouslySetInnerHTML={{ __html: block.new_request_content ?? "" }} />
            <button id="newRequestBtn" type="button" onClick={() => router.push(paths.home)} {...$.new_request_button}>
              {block.new_request_button}
            </button>
          </div>
        </div>
        <div
          className="center-text bottom-text"
          dangerouslySetInnerHTML={{ __html: moreInfo }}
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("[data-print]")) {
              e.preventDefault();
              window.print();
            }
          }}
        />
      </div>
    </div>
  );
}
