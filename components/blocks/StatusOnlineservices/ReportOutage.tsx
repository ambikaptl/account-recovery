"use client";

import { useEffect, useState } from "react";

export interface KnownEvent {
  eventId: string;
  gameTitle: string;
  platform: string;
  title?: string;
}

interface Props {
  labels: Record<string, string | undefined>;
  countries: { name: string; isps: string[] }[];
  gameTitles: string[];
  platforms: string[];
  events: KnownEvent[];
  eventDetailsHref: string;
}

type Result = { kind: "found"; href: string } | { kind: "submitted" } | null;

const STEP_TITLES = ["have_you_taken_these_steps", "find_known_events", "cs_final_details"];

export function ReportOutage({ labels: t, countries, gameTitles, platforms, events, eventDetailsHref }: Props) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [error, setError] = useState("");
  const [checked, setChecked] = useState({ twitter: false, refresh: false });
  const [game, setGame] = useState("");
  const [platform, setPlatform] = useState("");
  const [form, setForm] = useState({ connectionType: "", postalCode: "", country: "", isp: "", details: "" });
  const [result, setResult] = useState<Result>(null);

  useEffect(() => {
    document.body.classList.toggle("modal-open", open);
    return () => document.body.classList.remove("modal-open");
  }, [open]);

  const go = (to: number) => {
    setError("");
    setStep(to);
  };
  const close = () => setOpen(false);

  const searched = Boolean(game || platform);
  const matches = searched
    ? events.filter((e) => (!game || e.gameTitle === game) && (!platform || e.platform === platform))
    : [];
  const eventHref = (eventId: string) => `${eventDetailsHref}${eventDetailsHref.includes("?") ? "&" : "?"}event=${eventId}&game=${encodeURIComponent(game)}`;
  const isps = countries.find((c) => c.name === form.country)?.isps ?? [];

  const nextFromStep = () => {
    if (step === 0) {
      if (checked.twitter && checked.refresh) go(1);
      else setError("Please check both boxes to continue.");
    } else if (step === 1) {
      if (game && platform) go(2);
      else setError("Game Title and Game Platform are required");
    }
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.connectionType) return setError("Connection Type is required");
    if (!form.country) return setError("Country is required");
    if (!form.isp) return setError("ISP is required");
    if (!form.postalCode) return setError("ZIP Code / Postal Code is required");
    setError("");
    setResult({ kind: "submitted" });
  };

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value, ...(key === "country" ? { isp: "" } : {}) }));

  const stepClass = (i: number) =>
    `mdl-step${i === step ? " is-active" : ""}${i < step ? " mdl-step--completed" : ""}${i === step && error ? " mdl-step--error" : ""}`;

  const label = (i: number) => (
    <span className="mdl-step__label">
      <span className="mdl-step__label-indicator">
        <span className="mdl-step__label-indicator-content">{i + 1}</span>
      </span>
      <span className="mdl-step__title">
        <span className="mdl-step__title-text">{t[STEP_TITLES[i]]}</span>
        {i === step && error ? <span className="mdl-step__title-message">{error}</span> : null}
      </span>
    </span>
  );

  const cancel = (
    <button className="mdl-button mdl-js-button mdl-js-ripple-effect" data-stepper-cancel="true" type="button" onClick={close}>
      {t.cancel}
    </button>
  );
  const back = (
    <button data-stepper-back="true" type="button" onClick={() => go(step - 1)}>
      {t.back}
    </button>
  );
  const next = (
    <button className="mdl-button mdl-js-button mdl-js-ripple-effect mdl-button--colored mdl-button--raised" data-stepper-next="true" type="button" onClick={nextFromStep}>
      {t.next}
    </button>
  );

  return (
    <>
      <h3>
        {t.cs_experiencing_an_outage}
        <br />
        <a className="newRow oshpBtn ybord" onClick={() => setOpen(true)}>
          {t.cs_let_us_know}
        </a>
      </h3>
      {open ? (
        <>
          <div
            aria-labelledby="myModalLabel"
            className="modal fade in"
            id="reportOutageModal"
            role="dialog"
            tabIndex={-1}
            style={{ display: "block" }}
            onClick={(e) => {
              if (e.target === e.currentTarget) close();
            }}
          >
            <div className="modal-dialog" role="document">
              <div className="modal-content">
                <form method="post" action="#" onSubmit={submit}>
                  <div className="modal-header grad">
                    <button aria-label="Close" className="close" type="button" onClick={close}>
                      <span aria-hidden="true">&times;</span>
                    </button>
                    <h4 className="modal-title" id="myModalLabel">
                      {t.report_an_outage}
                    </h4>
                  </div>
                  <div className="modal-body">
                    <section className="reportOutageStepperSection" style={result ? { display: "none" } : undefined}>
                      <div className="mdl-grid">
                        <div className="mdl-cell mdl-cell--12-col">
                          <ul className="mdl-stepper mdl-stepper--linear" id="reportOutageStepper">
                            <li className={stepClass(0)}>
                              {label(0)}
                              <div className="mdl-step__content">
                                <p>{t.let_s_make_sure_you_have_the_latest_information}</p>
                                <p>
                                  <input
                                    id="checkedTwitter"
                                    type="checkbox"
                                    checked={checked.twitter}
                                    onChange={(e) => setChecked((c) => ({ ...c, twitter: e.target.checked }))}
                                  />
                                  <span dangerouslySetInnerHTML={{ __html: t.cs_have_you_checked_our ?? "" }} />
                                </p>
                                <p>
                                  <input
                                    id="refreshPage"
                                    type="checkbox"
                                    checked={checked.refresh}
                                    onChange={(e) => setChecked((c) => ({ ...c, refresh: e.target.checked }))}
                                  />
                                  <span dangerouslySetInnerHTML={{ __html: t.cs_have_you ?? "" }} />
                                </p>
                              </div>
                              <div className="actionButtons">
                                <div className="mdl-step__actions">
                                  {cancel}
                                  {next}
                                </div>
                              </div>
                            </li>
                            <li className={stepClass(1)}>
                              {label(1)}
                              <div className="mdl-step__content">
                                <div id="step2Body">
                                  <p>{t.next_let_s_find_any_known_events}</p>
                                  <div className="row">
                                    <div className="col-md-6 col-xs-12">
                                      <label>{t.game_title}</label>
                                      <div className="modalPicklist">
                                        <select id="game" name="gameTitle" className="form-control" size={1} value={game} onChange={(e) => setGame(e.target.value)}>
                                          <option value=""></option>
                                          {gameTitles.map((g) => (
                                            <option key={g}>{g}</option>
                                          ))}
                                        </select>
                                        <span aria-hidden="true" className="glyphicon glyphicon-chevron-down"></span>
                                      </div>
                                    </div>
                                    <div className="col-md-6 col-xs-12">
                                      <label>{t.game_platform}</label>
                                      <div className="modalPicklist">
                                        <select id="platform" name="platform" className="form-control" size={1} value={platform} onChange={(e) => setPlatform(e.target.value)}>
                                          <option value=""></option>
                                          {platforms.map((p) => (
                                            <option key={p}>{p}</option>
                                          ))}
                                        </select>
                                        <span aria-hidden="true" className="glyphicon glyphicon-chevron-down"></span>
                                      </div>
                                    </div>
                                  </div>
                                  <div id="foundIssuesTable" style={{ display: matches.length ? "block" : "none" }}>
                                    <p className="outageFoundTitle">{t.known_event_s_found}</p>
                                    <table className="table eventTable">
                                      <tbody>
                                        {matches.map((e) => (
                                          <tr key={`${e.eventId}-${e.platform}-${e.gameTitle}`} className="loadedEvent" style={{ display: "table-row" }}>
                                            <td>
                                              [<span className="eventId">{e.eventId}</span>] <span className="eventTitle">{e.title}</span>
                                              <br />
                                              <a href={eventHref(e.eventId)} className="eventLink">
                                                {t.view_event}
                                              </a>
                                            </td>
                                            <td className="actionLinks">
                                              <a
                                                className="yes"
                                                href="#"
                                                onClick={(ev) => {
                                                  ev.preventDefault();
                                                  setResult({ kind: "found", href: eventHref(e.eventId) });
                                                }}
                                              >
                                                Yes, this is it
                                              </a>
                                            </td>
                                            <td className="actionLinks">
                                              <a
                                                className="no"
                                                href="#"
                                                onClick={(ev) => {
                                                  ev.preventDefault();
                                                  go(2);
                                                }}
                                              >
                                                {t.not_my_event}
                                              </a>
                                            </td>
                                          </tr>
                                        ))}
                                      </tbody>
                                    </table>
                                  </div>
                                  <div id="noIssuesMessage" style={{ display: searched && !matches.length ? "block" : "none" }}>
                                    {t.no_events_found}
                                  </div>
                                </div>
                              </div>
                              <div className="actionButtons">
                                <div className="mdl-step__actions">
                                  {back}
                                  {cancel}
                                  {next}
                                </div>
                              </div>
                            </li>
                            <li className={stepClass(2)}>
                              {label(2)}
                              <div className="mdl-step__content step3">
                                <div id="step3Body">
                                  <p>{t.cs_couldnt_find_an_event}</p>
                                  <div className="row">
                                    <div className="col-lg-6 col-md-6 col-xs-12">
                                      <label>{t.connection_type}</label>
                                      <div className="modalPicklist">
                                        <span aria-hidden="true" className="glyphicon glyphicon-chevron-down"></span>
                                        <select id="connectionType" name="connectionType" value={form.connectionType} onChange={set("connectionType")}>
                                          <option value="">{t.none}</option>
                                          <option value={t.wired}>{t.wired}</option>
                                          <option value={t.wireless}>{t.wireless}</option>
                                        </select>
                                      </div>
                                    </div>
                                    <div className="col-lg-6 col-md-6 col-xs-12">
                                      <label>{t.zip_code_postal_code}</label>
                                      <input id="postalCode" maxLength={12} name="postalCode" size={20} type="text" value={form.postalCode} onChange={set("postalCode")} />
                                    </div>
                                  </div>
                                  <div className="row">
                                    <div className="col-lg-6 col-md-6 col-xs-12">
                                      <label>{t.country}</label>
                                      <div className="modalPicklist">
                                        <select id="country" name="country" value={form.country} onChange={set("country")}>
                                          <option value="">{t.none}</option>
                                          {countries.map((c) => (
                                            <option key={c.name} value={c.name}>
                                              {c.name}
                                            </option>
                                          ))}
                                        </select>
                                        <span aria-hidden="true" className="glyphicon glyphicon-chevron-down"></span>
                                      </div>
                                    </div>
                                    <div className="col-lg-6 col-md-6 col-xs-12">
                                      <label>{t.internet_service_provider_isp}</label>
                                      <div className="modalPicklist">
                                        <select id="isp" name="ISP" value={form.isp} onChange={set("isp")}>
                                          <option value="">{t.none}</option>
                                          {form.country
                                            ? [...isps, t.other ?? "Other"].map((isp) => (
                                                <option key={isp} className="loadedISP" value={isp}>
                                                  {isp}
                                                </option>
                                              ))
                                            : null}
                                        </select>
                                        <span aria-hidden="true" className="glyphicon glyphicon-chevron-down"></span>
                                      </div>
                                    </div>
                                  </div>
                                  <p>{t.any_other_details}</p>
                                  <textarea id="details" name="details" value={form.details} onChange={set("details")}></textarea>
                                </div>
                              </div>
                              <div className="actionButtons">
                                <div className="mdl-step__actions">
                                  {back}
                                  <button
                                    className="mdl-button mdl-js-button mdl-js-ripple-effect mdl-button--colored mdl-button--raised green"
                                    data-stepper-next="true"
                                    id="submitBtn"
                                    type="submit"
                                  >
                                    {t.send_report}
                                  </button>
                                  {cancel}
                                </div>
                              </div>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </section>
                    <section id="foundEventMessage" className="foundFinalMessage" style={{ display: result?.kind === "found" ? "block" : "none" }}>
                      <h4>{t.glad_we_could_help}</h4>
                      <p dangerouslySetInnerHTML={{ __html: t.be_sure_to_follow_the_event_for_the_latest_informa ?? "" }} />
                      <p>
                        <a className="oshpBtn green" id="eventURL" href={result?.kind === "found" ? result.href : undefined}>
                          {t.view_event}
                        </a>
                      </p>
                    </section>
                    <section id="submitMessage" className="finalMessage" style={{ display: result?.kind === "submitted" ? "block" : "none" }}>
                      <h4>{t.thank_you_for_your_report}</h4>
                      <p dangerouslySetInnerHTML={{ __html: t.please_check_back_here_or_our_a_href_http_www_twit ?? "" }} />
                      <p>
                        <button aria-label="Close" className="oshpBtn orange" type="button" onClick={close}>
                          {t.close}
                        </button>
                      </p>
                    </section>
                  </div>
                </form>
              </div>
            </div>
          </div>
          <div className="modal-backdrop fade in"></div>
        </>
      ) : null}
    </>
  );
}
