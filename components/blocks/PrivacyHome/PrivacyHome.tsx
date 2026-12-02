"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { COUNTRIES, privacyApi, resetSession, saveLocation, US_STATES, validEmail } from "@/lib/privacy";
import type { AemBlock } from "@/lib/types";
import "./privacy-home.css";

const NOT_MOCKED = "Only Activision login is available in this demo";

export function PrivacyHome({ block, lang, paths }: { block: AemBlock; lang?: string; paths: { request: string; confirmation: string } }) {
  const router = useRouter();
  const [open, setOpen] = useState<"login" | "request" | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState(false);
  const [busy, setBusy] = useState(false);
  const [country, setCountry] = useState("None");
  const [state, setState] = useState("None");

  useEffect(() => {
    resetSession().catch(() => {});
  }, []);
  const [terms, setTerms] = useState(false);
  const $ = block.$ ?? {};

  const isUS = country === "United States";
  const canProceed = country !== "None" && (!isUS || state !== "None") && terms;

  async function login() {
    setLoginError(false);
    setBusy(true);
    try {
      await privacyApi("/auth/activision", { email, password });
      router.push(paths.confirmation);
    } catch {
      setLoginError(true);
      setBusy(false);
    }
  }

  function proceed() {
    saveLocation({ country, state: isUS ? state : "" });
    router.push(paths.request);
  }

  const accordion = (
    id: "login" | "request",
    icon: string,
    title: string,
    sub: string,
    content: React.ReactNode,
    extraClass = "",
  ) => (
    <div className="accordion panel">
      <a
        className={open === id ? "" : "collapsed"}
        role="button"
        href={`#${id}Accordion`}
        aria-expanded={open === id}
        aria-controls={`${id}Accordion`}
        onClick={(e) => {
          e.preventDefault();
          setOpen(open === id ? null : id);
        }}
      >
        <div className="accordion-button">
          <div className="accordion-icon">{block[icon]?.url ? <img src={block[icon].url} alt="" /> : null}</div>
          <div className="accordion-title panel-heading" role="tab" id={`${id}Header`}>
            <div className="title-main" {...$[title]}>{block[title]}</div>
            <div className="title-sub" {...$[sub]}>{block[sub]}</div>
          </div>
        </div>
      </a>
      <div
        className={`collapsed-content ${extraClass} panel-collapse collapse${open === id ? " in" : ""}`}
        id={`${id}Accordion`}
        role="tabpanel"
        aria-labelledby={`${id}Header`}
      >
        {content}
      </div>
    </div>
  );

  return (
    <div className="privacy-home">
      <div className="home-container panel-group" id="pageData" lang={lang} role="tablist" aria-multiselectable="true">
        {accordion(
          "login",
          "case_status_accordion_icon",
          "case_status_title_text",
          "case_status_sub_title_text",
          <>
            <div className="text-content" dangerouslySetInnerHTML={{ __html: block.case_status_content ?? "" }} {...$.case_status_content} />
            <div className="login-flex">
              <div className="atvi-login-box">
                <div className="atvi-logo">{block.atvi_logo?.url ? <img src={block.atvi_logo.url} alt="Activision Logo" /> : null}</div>
                <input id="email" type="email" placeholder={block.email_text} value={email} onChange={(e) => setEmail(e.target.value)} />
                <input
                  id="password"
                  type="password"
                  placeholder={block.password_text}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <div className={`error login-error${loginError ? " display" : ""}`} {...$.login_error_text}>{block.login_error_text}</div>
                <button type="button" className="atvi-login-button" disabled={busy || !validEmail(email) || !password} onClick={login}>
                  {block.submit_button_text}
                </button>
              </div>
              <span className="divider"></span>
              <div className="login-button-grid">
                <button type="button" className="login-button psn" title={NOT_MOCKED}><span></span>PLAYSTATION</button>
                <button type="button" className="login-button xbl" title={NOT_MOCKED}>
                  <span></span>
                  <div className="multi-line-btn xms">
                    <div className="xbox">XBOX</div>
                    <div className="mstore">MICROSOFT STORE</div>
                  </div>
                </button>
                <button type="button" className="login-button steam" title={NOT_MOCKED}><span></span>STEAM</button>
                <button type="button" className="login-button bnet" title={NOT_MOCKED}><span></span>BATTLE.NET</button>
                <button type="button" className="login-button epic" title={NOT_MOCKED}><span></span>EPIC GAMES</button>
                <button type="button" className="login-button codm_facebook" title={NOT_MOCKED}>
                  <span></span>
                  <div className="multi-line-btn">
                    <div>{block.facebook_auth_text}</div>
                    <div>CALL OF DUTY: MOBILE</div>
                  </div>
                </button>
                <button type="button" className="login-button CODM" title={NOT_MOCKED}>
                  <span></span>
                  <div className="cod-sm-txt-logo">{block.codm_button_logo?.url ? <img src={block.codm_button_logo.url} alt="CoD Mobile Logo Text" /> : null}</div>
                </button>
                <button type="button" className="login-button WZM" title={NOT_MOCKED}>
                  <span></span>
                  <div className="multi-line-btn wzm">
                    <div>CALL OF DUTY:</div>
                    <div>WARZONE MOBILE</div>
                  </div>
                </button>
                {block.is_ubisoft_enabled ? (
                  <button type="button" className="login-button ubi" title={NOT_MOCKED}><span></span>UBISOFT CONNECT</button>
                ) : null}
                <button type="button" className="login-button na" title={NOT_MOCKED}><span></span>NINTENDO</button>
              </div>
            </div>
          </>,
          "case-status",
        )}
        {accordion(
          "request",
          "new_request_accordion_icon",
          "new_request_title_text",
          "new_request_sub_title_text",
          <>
            <div className="text-content" dangerouslySetInnerHTML={{ __html: block.new_request_content ?? "" }} {...$.new_request_content} />
            <div className="select-container">
              <span className="required-indicator">*</span>
              <div className="custom-select">
                <select className="privacy-dropdown" id="country" name="country" required value={country} onChange={(e) => setCountry(e.target.value)}>
                  <option value="None">Country of Residence</option>
                  {COUNTRIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className={`select-container${isUS ? "" : " hidden"}`}>
              <span className="required-indicator">*</span>
              <div className="custom-select">
                <select className="privacy-dropdown" id="state" name="state" required value={state} onChange={(e) => setState(e.target.value)}>
                  <option value="None">State of Residence</option>
                  {US_STATES.map((s) => (
                    <option key={s.value} value={s.value}>{s.label}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="terms-conditions">
              <input type="checkbox" id="terms" name="terms" checked={terms} onChange={(e) => setTerms(e.target.checked)} />
              <label htmlFor="terms" {...$.terms_text}>{block.terms_text}</label>
            </div>
            <button type="button" className="proceed-button" disabled={!canProceed} onClick={proceed}>
              {block.proceed_button_text}
            </button>
          </>,
        )}
      </div>
    </div>
  );
}
