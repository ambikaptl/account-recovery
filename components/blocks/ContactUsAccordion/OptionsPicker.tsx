"use client";

import { useEffect, useState } from "react";
import "./contact-us-accordion.css";

export interface Game {
  id: string;
  name: string;
  boxArt?: string;
  platforms: string[];
  topics: { title: string; platforms: string[] }[];
  issues: { title: string; topics: string[]; platform?: string }[];
}

const PLATFORMS: [string, string, string, string][] = [
  ["Xbox Series XS", "XBOX Series X|S", "xboxxs", "consoles"],
  ["PlayStation 5", "PlayStation 5", "ps5", "consoles"],
  ["Xbox One", "XBOX One", "xboxone", "consoles"],
  ["PlayStation 4", "PlayStation 4", "ps4", "consoles"],
  ["Xbox 360", "XBOX 360", "xbox360", "consoles"],
  ["PlayStation 3", "PlayStation 3", "ps3", "consoles"],
  ["Nintendo Switch 2", "Nintendo Switch 2", "switch2", "consoles"],
  ["Nintendo Switch", "Nintendo Switch", "switch", "consoles"],
  ["Wii U", "Wii U", "wiiu", "consoles"],
  ["Battle.net", "Battle.net", "bnet", "pc"],
  ["Steam", "Steam", "steam", "pc"],
  ["Microsoft Store", "XBOX on PC", "gamepass", "pc"],
  ["Epic Games", "Epic Games", "epic", "pc"],
  ["Windows", "Windows", "windows", "pc"],
  ["Xbox Game Pass", "XBOX Game Pass", "gamepass", "gs"],
  ["PC Game Pass", "PC Game Pass", "gamepass", "gs"],
  ["Xbox Cloud Gaming (Beta)", "XBOX Cloud Gaming (Beta)", "xcg", "gs"],
  ["Ubisoft+", "Ubisoft+", "ubi", "gs"],
  ["iOS", "iOS", "ios", "mobile"],
  ["Android", "Android", "android", "mobile"],
];
const BUCKETS = ["consoles", "pc", "gs", "mobile"];
const PROFILE_API = process.env.NEXT_PUBLIC_PROFILE_API || "/api/options/profile";

type Labels = Record<string, string>;

export function OptionsPicker({ labels: t, games, resultsPath }: { labels: Labels; games: Game[]; resultsPath: string }) {
  const [loggedIn, setLoggedIn] = useState<boolean | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  const [picked, setPicked] = useState<string[]>([]);

  useEffect(() => {
    const query = new URLSearchParams(window.location.search).has("loggedout") ? "?loggedout" : "";
    fetch(PROFILE_API + query, { credentials: "include" }).then(
      (res) => {
        setLoggedIn(res.ok);
        if (res.ok) setOpen(0);
      },
      () => setLoggedIn(false),
    );
  }, []);

  const game = games.find((g) => g.name === picked[0]);
  const [, platform, topic] = picked;
  const allowed = new Set(game?.platforms);

  function choose(step: number, value: string) {
    setPicked([...picked.slice(0, step), value]);
    setOpen(step + 1);
  }

  function reopen(step: number) {
    if (picked[step] === undefined) return;
    setPicked(picked.slice(0, step));
    setOpen(step);
  }

  const panel = (step: number, label: string, prompt: string, body: React.ReactNode) => {
    const selected = picked[step];
    return (
      <div className="panel panel-default">
        <div className="panel-heading" role="tab">
          <h4 className="panel-title">
            <a
              className={`${open === step ? "" : "collapsed"}${selected !== undefined ? " clickable" : ""}${step === 3 ? " issue" : ""}`}
              role="button"
              href="#"
              aria-expanded={open === step}
              onClick={(e) => {
                e.preventDefault();
                reopen(step);
              }}
            >
              {t[label]} <span> | </span>
              <span className={`def-txt${selected !== undefined ? " inactive" : ""}`}>{t[prompt]}</span>
              <span className={`selected-option${selected !== undefined ? "" : " inactive"}`}>
                {step === 1 ? PLATFORMS.find((p) => p[0] === selected)?.[1] : selected}
              </span>
            </a>
          </h4>
        </div>
        <div className={`panel-collapse collapse${open === step ? " in" : ""}`} role="tabpanel">
          <div className="panel-body">{body}</div>
        </div>
      </div>
    );
  };

  const pick = (step: number, value: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    choose(step, value);
  };

  return (
    <div className="contact-us-accordion">
      <div className="contact-us-accordion-container">
        <div className="container-fluid region-selector-container">
          <div className="container">
            <div className="collapse" id="region-select" />
          </div>
        </div>
        <div className="contact-us-2k17">
          <div className="content">
            <h2 className="container so-intro" style={loggedIn === false ? { display: "none" } : undefined}>
              {t.cs_need_help_with}
            </h2>
            <div className="container content">
              <div className="diff-auth" style={loggedIn === false ? { display: "block" } : undefined}>
                <h2>{t.cs_acct_intro}</h2>
                <p>{t.cs_why_log_in}</p>
                <div>
                  <a href="#" className="opts-sign-up">{t.cs_sign_up}</a>
                  <a href="#" className="opts-log-in">{t.cs_log_in}</a>
                </div>
                <p dangerouslySetInnerHTML={{ __html: t.cs_cannot_log_in ?? "" }} />
              </div>
              <div className="panel-group" id="accordion" role="tablist" aria-multiselectable="true">
                {panel(
                  0,
                  "cs_game",
                  "cs_select_your_game",
                  <ul className="games list" id="games">
                    {games.map((g) => (
                      <li key={g.id} className="game-list-item" data-game-id={g.id} data-game-title={g.name}>
                        <a href="#" className="image" data-title={g.name} onClick={pick(0, g.name)}>
                          {g.boxArt ? <img alt={g.name} src={g.boxArt} /> : g.name}
                        </a>
                      </li>
                    ))}
                  </ul>,
                )}
                {panel(
                  1,
                  "cs_platform",
                  "cs_select_your_platform",
                  <div className={`platforms list${allowed.size >= 5 ? " show-buckets" : ""}`} id="platforms">
                    {BUCKETS.map((bucket) => (
                      <div key={bucket} className="bucket">
                        <h5 className="bucket-name">{t[`cs_options_${bucket}`]}</h5>
                        <ul className="rect platform">
                          {PLATFORMS.filter((p) => p[3] === bucket).map(([id, label, icon]) => (
                            <li key={id} className={`platform-list-item${allowed.has(id) ? "" : " hide-el"}`} id={id}>
                              <a data-display-title={label} data-title={id} href="#" className={icon} onClick={pick(1, id)}>
                                <span className="icon"></span>
                                <span className={icon === "xcg" || icon === "ubi" ? "txt" : undefined}>{label}</span>
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>,
                )}
                {panel(
                  2,
                  "cs_topic",
                  "cs_ok_got_it",
                  <ul className="rect list" id="topics">
                    {(game?.topics ?? []).map((tp) => (
                      <li key={tp.title} className={`topic-list-item${platform && tp.platforms.includes(platform) ? "" : " hide-el"}`}>
                        <a data-title={tp.title} href="#" onClick={pick(2, tp.title)}>{tp.title}</a>
                      </li>
                    ))}
                  </ul>,
                )}
                {panel(
                  3,
                  "cs_issue",
                  "cs_whats_your_issue",
                  <ul className="rect list" id="issues">
                    {(game?.issues ?? []).map((issue) => {
                      const shown =
                        topic !== undefined &&
                        issue.topics.includes(topic) &&
                        (!issue.platform || issue.platform === "none" || issue.platform === platform);
                      const query = new URLSearchParams({ g: picked[0] ?? "", pt: platform ?? "", t: topic ?? "", i: issue.title });
                      return (
                        <li key={issue.title} className={`issue-list-item${shown ? "" : " hide-el"}`}>
                          <a data-title={issue.title} href={`${resultsPath}${resultsPath.includes("?") ? "&" : "?"}${query}`}>{issue.title}</a>
                        </li>
                      );
                    })}
                  </ul>,
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
