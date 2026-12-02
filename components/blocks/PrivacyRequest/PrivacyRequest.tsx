"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  pickStateSpecific,
  PRIVACY_ICONS,
  privacyApi,
  validEmail,
  type LinkedAccount,
  type StateSpecific,
  useSavedLocation,
} from "@/lib/privacy";
import type { AemBlock } from "@/lib/types";
import "./privacy-request.css";

type RequestType = "sar" | "dpr" | "rtbf" | "ccpa";
const API_TYPE: Record<RequestType, string> = { sar: "SAR", dpr: "DPR", rtbf: "RTBF", ccpa: "DNSMPI" };
const PROVIDER_NAMES: Record<string, string> = { psn: "PLAYSTATION", xbl: "XBOX | MICROSOFT STORE", bnet: "Battle.net", battle: "Battle.net", steam: "Steam" };
const NOT_MOCKED = "Only Activision login is available in this demo";
const FIRST_PARTY = [
  { key: "psn", channel: "psn", label: "PLAYSTATION" },
  { key: "xbl", channel: "xbl", label: "" },
  { key: "steam", channel: "steam", label: "STEAM" },
  { key: "bnet battle", channel: "battle", label: "BATTLE.NET" },
  { key: "epic", channel: "epic", label: "EPIC GAMES" },
  { key: "ubi", channel: "ubi", label: "UBISOFT CONNECT" },
  { key: "na", channel: "na", label: "NINTENDO" },
];

const withQuery = (url: string, query: string) => `${url}${url.includes("?") ? "&" : "?"}${query}`;

interface Paths {
  home: string;
  confirmation: string;
  error: string;
}

export function PrivacyRequest({ block, lang, paths }: { block: AemBlock; lang?: string; paths: Paths }) {
  const router = useRouter();
  const $ = block.$ ?? {};
  const location = useSavedLocation();
  const [username, setUsername] = useState<string | null>(null);
  const [accounts, setAccounts] = useState<LinkedAccount[]>([]);
  const [type, setType] = useState<RequestType | null>(null);
  const [modal, setModal] = useState<{ after?: "confirmation" } | null>(null);
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [loginError, setLoginError] = useState(false);
  const [terms, setTerms] = useState(false);
  const [games, setGames] = useState<string[]>([]);
  const [rtbfModal, setRtbfModal] = useState(false);
  const [rtbfConfirm, setRtbfConfirm] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (location === null || (location && !location.country)) router.replace(paths.home);
  }, [location, router, paths.home]);

  useEffect(() => {
    privacyApi<{ username?: string }>("/state").then((s) => setUsername(s.username ?? null), () => {});
  }, []);

  useEffect(() => {
    if (!username) return;
    privacyApi<LinkedAccount[]>("/auth/uno/accounts").then(setAccounts, () => setAccounts([]));
  }, [username]);

  if (!location) return <div className="privacy-request" />;

  const pick = (items: (StateSpecific & { description?: string })[] = []) => pickStateSpecific(items, location);
  const available = (t: RequestType) => Boolean(pick([{ country: block[`${t}_country`], state: block[`${t}_state`] }]));
  const channels = String(block.sar_auth_channels ?? "");

  async function login() {
    setLoginError(false);
    setBusy(true);
    try {
      const { username: name } = await privacyApi<{ username: string }>("/auth/activision", credentials);
      setUsername(name);
      if (modal?.after === "confirmation") return router.push(paths.confirmation);
      setModal(null);
    } catch {
      setLoginError(true);
    }
    setBusy(false);
  }

  async function submit() {
    if (!type) return;
    setBusy(true);
    try {
      const { caseNumber } = await privacyApi<{ caseNumber: string }>(`/requests/${API_TYPE[type]}`, { games, language: lang });
      router.push(withQuery(paths.confirmation, `r=${caseNumber}`));
    } catch {
      router.push(paths.error);
    }
  }

  function choose(next: RequestType | null) {
    setType(next);
    setTerms(false);
    setGames([]);
  }

  const description = (items: (StateSpecific & { description?: string })[] | undefined) => {
    const item = pick(items);
    return item ? <div className="state-specific display" dangerouslySetInnerHTML={{ __html: item.description ?? "" }} /> : null;
  };

  const check = (on: boolean | "confirmed" | "not-confirmed") => (
    <span className={`checkbox-auth${on ? ` display ${on === true ? "confirmed" : on}` : ""}`}>
      <span className="checkmark-auth">L</span>
    </span>
  );

  const loginInputs = (idPrefix: string, labels: { email: string; password: string }) => (
    <>
      <input
        id={`${idPrefix}-email`}
        type="email"
        placeholder={block[labels.email]}
        value={credentials.email}
        onChange={(e) => setCredentials({ ...credentials, email: e.target.value })}
      />
      <input
        id={`${idPrefix}-password`}
        type="password"
        placeholder={block[labels.password]}
        value={credentials.password}
        onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
      />
    </>
  );
  const canLogin = !busy && validEmail(credentials.email) && Boolean(credentials.password);

  const linked = username ? accounts : [];

  const linkedState = (channel: string) => {
    const acct = linked.find((a) => a.provider === channel || (channel === "battle" && a.provider === "bnet"));
    return acct ? (acct.authenticated ? "confirmed" : "not-confirmed") : false;
  };

  const authButtons = (t: "sar" | "rtbf" | "ccpa") => {
    const showCodm = t === "rtbf" || (t === "sar" && channels.includes("codm"));
    const showWzm = (t === "rtbf" || (t === "sar" && channels.includes("wzm"))) && !location?.country.includes("China");
    const firstParty = FIRST_PARTY.filter(
      (fp) => (t === "sar" ? channels.includes(fp.channel) : true) && (fp.channel !== "ubi" || (t !== "sar" && block.is_ubisoft_enabled)),
    );
    return (
      <div className="auth-btn-container">
        <div className={`primary-auth${showWzm ? " small-gap" : ""}`}>
          <button type="button" className={`primary-btn atvi-btn${t === "ccpa" ? "" : " atvi-btn-rich"}${username ? " confirmed" : ""}`} onClick={() => !username && setModal({})}>
            {check(Boolean(username))}
            <img src={`${PRIVACY_ICONS}/gdpr-logo-activision.png`} alt="Activision Logo" />
          </button>
          {showCodm && !showWzm ? <span className="auth-divider"></span> : null}
          {showCodm ? (
            <button type="button" className="primary-btn codm-btn" title={NOT_MOCKED}>
              {check(false)}
              <img src={`${PRIVACY_ICONS}/codmobilelogo2x.png`} alt="CoD Mobile Logo" />
            </button>
          ) : null}
          {showWzm && block.wzm_logo?.url ? (
            <button type="button" className="primary-btn wzm-btn display" title={NOT_MOCKED} disabled={Boolean(username)}>
              {check(false)}
              <img src={block.wzm_logo.url} alt="Warzone Mobile Logo" />
            </button>
          ) : null}
        </div>
        <div className="first-party-auth">
          {firstParty.map((fp) => (
            <button
              key={fp.key}
              type="button"
              className={`fp-button ${fp.key}${linkedState(fp.channel) ? ` ${linkedState(fp.channel)}` : ""}`}
              title={NOT_MOCKED}
              disabled={Boolean(username) && !linkedState(fp.channel)}
            >
              {check(linkedState(fp.channel))}
              <span className="icon"></span>
              {fp.label || (
                <div className="multi-line-btn xms">
                  <div className="xbox">XBOX</div>
                  <div className="mstore">MICROSOFT STORE</div>
                </div>
              )}
            </button>
          ))}
        </div>
      </div>
    );
  };

  const atvi = linked.find((a) => a.provider === "uno");
  const platforms = linked.filter((a) => a.provider !== "uno");
  const detected = linked.length > 0;
  const accountsBox = (t: "sar" | "rtbf", bottomNotDetected: string) => (
    <div className={`auth-display-container${username ? " display" : ""}${detected ? " acct-detected-confirmed" : " acct-not-detected"}`}>
      <div className="auth-display-top-text">
        <span className={`acct-not-detected${detected ? "" : " display"}`}>{block.acct_not_detected_message}</span>
        <span className={`acct-detected${detected ? " display" : ""}`}>{block.acct_detected_message}</span>
      </div>
      <div className={`auth-account-holder${detected ? " acct-detected-confirmed" : ""}`}>
        <div className="atvi-acct">
          <div className="bold">{block.atvi_account_title}</div>
          <div className={`atvi-username ${t}`}>{atvi?.username ?? username}</div>
        </div>
        <div className={`auth-divider${detected ? " acct-detected-confirmed" : ""}`}></div>
        <div className="fp-acct">
          <div className="bold">{block.linked_platforms_title}</div>
          <div className={`fp-usernames ${t}`}>
            {platforms.map((a) => (
              <span key={a.provider} className={a.provider}>
                {PROVIDER_NAMES[a.provider] ?? a.provider.toUpperCase()}: {a.username ?? `${PROVIDER_NAMES[a.provider] ?? a.provider} Account`}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="auth-display-bottom-text">
        <span className={`acct-not-detected${detected ? "" : " display"}`} dangerouslySetInnerHTML={{ __html: block[bottomNotDetected] ?? "" }} />
        <span className={`acct-detected${detected ? " display" : ""}`}>
          <span className="bottom-default display" dangerouslySetInnerHTML={{ __html: block.acct_detected_bottom_text ?? "" }} />
        </span>
      </div>
    </div>
  );

  const legend = (
    <div className="legend">
      <div className="legend-item">
        <span className="check-box blue"><span className="checkmark"></span></span>
        <div className="legend-text">{block.linked_and_confirmed_text}</div>
      </div>
      <div className="legend-item">
        <div className="check-box orange"><span className="checkmark"></span></div>
        <div className="legend-text">{block.linked_but_not_confirmed_text}</div>
      </div>
    </div>
  );

  const termsAndSubmit = (t: RequestType) => (
    <>
      <div className={`terms-conditions ${t}`}>
        <input type="checkbox" id={`${t}-terms`} checked={terms} onChange={(e) => setTerms(e.target.checked)} />
        <label htmlFor={`${t}-terms`} dangerouslySetInnerHTML={{ __html: block.terms_and_conditions_text ?? "" }} />
      </div>
      <div className="button-container">
        <button
          type="button"
          className={`request-button ${t}`}
          disabled={busy || !username || !terms}
          onClick={() => (t === "rtbf" ? setRtbfModal(true) : submit())}
          {...$[`${t}_submit_btn`]}
        >
          {block[`${t}_submit_btn`]}
        </button>
      </div>
    </>
  );

  const typeButton = (t: RequestType) =>
    available(t) ? (
      <a key={t} className="state-specific" role="button" tabIndex={0} onClick={() => choose(t)} onKeyDown={(e) => e.key === "Enter" && choose(t)}>
        <div className={`request-type-btn ${t}${t === "ccpa" ? " display" : ""}`} {...$[`request_type_button_${t}`]}>
          {block[`request_type_button_${t}`]}
        </div>
      </a>
    ) : null;

  return (
    <div className="privacy-request">
      <div className={`modal${modal ? " display" : ""}`}>
        <div className="modal-box">
          <div className="modal-box-container">
            <img
              tabIndex={0}
              role="button"
              aria-label="Close"
              className="close-modal"
              src={`${PRIVACY_ICONS}/x.svg`}
              alt="Modal Close Button"
              onClick={() => setModal(null)}
            />
            <div className="modal-contents atvi-login display" tabIndex={-1}>
              <div className="modal-title bold">{block.atvi_modal_title}</div>
              <div className="atvi-sub-header-rich" dangerouslySetInnerHTML={{ __html: block.atvi_sub_header_rich ?? "" }} />
              <div className="modal-auth">
                <span className="atvi-modal-logo-container">
                  {block.atvi_modal_logo?.url ? <img className="atvi-modal-logo" src={block.atvi_modal_logo.url} alt="Activision Logo" /> : null}
                </span>
                {loginInputs("atvi-modal", { email: "atvi_modal_email", password: "atvi_modal_password" })}
              </div>
              <div className={`error atvi-modal-login-error${loginError ? " display" : ""}`}>{block.atvi_modal_error}</div>
              <div className="captha-button">
                <button type="button" className="modal-button atvi-login-modal-button" disabled={!canLogin} onClick={login}>
                  {block.atvi_modal_btn}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={`rtbf-modal${rtbfModal ? " display" : ""}`}>
        <div className="rtbf-modal-box">
          <div className="rtbf-modal-header">{block.rtbf_modal_header}</div>
          <div className="rtbf-modal-content">
            <div className="warning-scroll-box bold" dangerouslySetInnerHTML={{ __html: block.rtbf_warning_scroll_message ?? "" }} />
            <label className="rtbf-modal-confirm" htmlFor="rtbf-modal-confirm">
              <input type="checkbox" id="rtbf-modal-confirm" checked={rtbfConfirm} onChange={(e) => setRtbfConfirm(e.target.checked)} />
              <div dangerouslySetInnerHTML={{ __html: block.rtbf_understand_message ?? "" }} />
            </label>
            <button className="cancel-button rtbf-modal-button" type="button" onClick={() => setRtbfModal(false)}>
              {block.rtbf_cancel_button}
            </button>
            <button className="confirm-button rtbf-modal-button" type="button" disabled={busy || !rtbfConfirm} onClick={submit}>
              {block.rtbf_accept_button}
            </button>
          </div>
        </div>
      </div>

      <div className="request-container panel-group" id="accordion" role="tablist" lang={lang}>
        <h2 className="main-title" {...$.welcome_header}>{block.welcome_header}</h2>
        <div className="accordion panel">
          <h3 className="accordion-title request-type panel-heading" role="tab" id="requestType">
            <img
              className={`accordion-icon${type ? "" : " rotate"}`}
              src={`${PRIVACY_ICONS}/${type ? "dd_closed_clickable2" : "dd_closed_active2"}.svg`}
              alt="Clickable Accordion Icon"
            />
            <a className="collapsed" role="button" aria-expanded={!type} onClick={() => type && choose(null)}>
              <span className="title-text panel-title" style={type ? { color: "#0862AF", cursor: "pointer" } : undefined}>
                {type ? block[`request_type_button_${type}`] : block.request_type_title}
              </span>
            </a>
          </h3>
          {type ? null : (
            <div className="accordion-content request-type panel-collapse collapse in" id="requestCollapse" role="tabpanel" aria-labelledby="requestType">
              <div className="text-content">{description(block.request_headers)}</div>
              <div className="request-type-container">{(["sar", "dpr", "rtbf", "ccpa"] as const).map(typeButton)}</div>
              <span className="divider"></span>
              <a
                className="previous-request-btn"
                role="button"
                tabIndex={0}
                onClick={() => (username ? router.push(paths.confirmation) : setModal({ after: "confirmation" }))}
              >
                <div className="request-type-btn return" {...$.request_type_button_return}>{block.request_type_button_return}</div>
              </a>
            </div>
          )}
        </div>

        <div className="accordion panel">
          <h3 className={`accordion-title select-accounts panel-heading${type ? " selected" : ""}`} role="tab" id="selectAccountTitle">
            <img
              className={`accordion-icon${type ? " rotate" : ""}`}
              src={`${PRIVACY_ICONS}/${type ? "dd_closed_active2" : "dd_closed2"}.svg`}
              alt="Clickable Accordion Icon"
            />
            <a className="collapsed" role="button">
              <span className="title-text panel-title" {...$.select_account_header}>{block.select_account_header}</span>
            </a>
          </h3>
          <div className="accordion-content request-auth">
            {type === "sar" ? (
              <div className="request-auth-container sar open" id="sarRequest" role="tabpanel">
                <div className="text-content">{description(block.sar_descriptions)}</div>
                <div className="auth-container sar">
                  {legend}
                  {authButtons("sar")}
                </div>
                {accountsBox("sar", "acct_not_detected_bottom_text")}
                <div className={`title-selection-container${username ? " display" : ""}`}>
                  <div className="container-header bold">{block.game_list_title_text}</div>
                  <div className="titles">
                    <div className={`selectable-titles${username ? " display" : ""}`}>
                      {(block.selectable_games ?? []).map((g: { selectable_label: string; selectable_value: string }) => (
                        <label key={g.selectable_value} htmlFor={g.selectable_value}>
                          <input
                            type="checkbox"
                            id={g.selectable_value}
                            checked={games.includes(g.selectable_value)}
                            onChange={(e) =>
                              setGames(e.target.checked ? [...games, g.selectable_value] : games.filter((v) => v !== g.selectable_value))
                            }
                          />
                          <div>{g.selectable_label}</div>
                        </label>
                      ))}
                    </div>
                    <span className={`title-divider${username ? " display" : ""}`}></span>
                    <div className={`preselected-titles${username ? " display" : ""}`}>
                      {(block.preselected_games ?? []).map((g: { preselected_label: string; preselected_value: string }) => (
                        <label key={g.preselected_value} htmlFor={g.preselected_value}>
                          <input type="checkbox" checked disabled readOnly />
                          <div>{g.preselected_label}</div>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
                {termsAndSubmit("sar")}
              </div>
            ) : null}

            {type === "dpr" ? (
              <div className="request-auth-container dpr open" id="dprRequest" role="tabpanel">
                <div className="text-content">{description(block.dpr_descriptions)}</div>
                <div className="auth-container dpr">
                  {username ? null : (
                    <span className="dpr-container">
                      {block.atvi_logo?.url ? <img src={block.atvi_logo.url} alt="Activision Logo" /> : null}
                      {loginInputs("dpr", { email: "dpr_email", password: "dpr_password" })}
                      <div className={`error dpr-login-error${loginError ? " display" : ""}`}>{block.dpr_error}</div>
                      <div className="button-container">
                        <button type="button" className="request-button dpr-login-button no-submit" disabled={!canLogin} onClick={login}>
                          {block.dpr_login_btn}
                        </button>
                      </div>
                    </span>
                  )}
                  <div className={`dpr-auth-success${username ? " display" : ""}`}>
                    {check(true)}
                    <img src={`${PRIVACY_ICONS}/gdpr-logo-activision.png`} alt="ATVI Log Button" />
                  </div>
                </div>
                {termsAndSubmit("dpr")}
              </div>
            ) : null}

            {type === "rtbf" ? (
              <div className="request-auth-container rtbf open" id="rtbfRequest" role="tabpanel">
                <div className="text-content">{description(block.rtbf_descriptions)}</div>
                <div className="auth-container rtbf">
                  {legend}
                  {authButtons("rtbf")}
                </div>
                <h3 className="rtbf-warning">{block.rtbf_warning_text}</h3>
                {accountsBox("rtbf", "acct_not_detected_bottom_text_rtbf")}
                {termsAndSubmit("rtbf")}
              </div>
            ) : null}

            {type === "ccpa" ? (
              <div className="request-auth-container ccpa open" id="ccpaRequest" role="tabpanel">
                <div className="text-content">{description(block.ccpa_descriptions)}</div>
                <div className="auth-container ccpa">{authButtons("ccpa")}</div>
                {termsAndSubmit("ccpa")}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
