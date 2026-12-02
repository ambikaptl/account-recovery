"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { clearSsoCookies, isLoggedIn, ssoLinks } from "@/lib/sso";

export function NavbarToggle({ brand, children }: { brand: React.ReactNode; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="navbar-header">
        <button
          aria-controls="navbartest"
          aria-expanded={open}
          className={`navbar-toggle${open ? "" : " collapsed"}`}
          type="button"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="sr-only">Toggle navigation</span>
          <span className="icon-bar"></span>
          <span className="icon-bar"></span>
          <span className="icon-bar"></span>
        </button>
        {brand}
      </div>
      <div className={`navbar-collapse collapse${open ? " in" : ""}`} id="navbartest">
        {children}
      </div>
    </>
  );
}

interface Locale {
  code: string;
  name: string;
  country: string;
  href: string;
  selected: boolean;
}

const LANGUAGE: Record<string, string> = {
  en: "English", es: "Español", fr: "Français", de: "Deutsch", it: "Italiano", pt: "Português",
  ko: "한국어", ja: "日本語", fi: "English", nb: "English", no: "English", "zh-cn": "简体中文", "zh-tw": "繁體中文",
};
const languageOf = (l: Locale) => LANGUAGE[l.code] ?? LANGUAGE[l.code.split("-")[0]] ?? l.name;

export function LocaleSelector({ current, locales }: { current: { name: string; country: string }; locales: Locale[] }) {
  const [open, setOpen] = useState(false);
  if (locales.length < 2) return null;
  const others = locales
    .filter((l) => !l.selected)
    .map((l) => ({ ...l, label: languageOf(l) }))
    .sort((a, b) => (a.label < b.label ? -1 : 1));
  return (
    <div className={`atvi-component atvi-locale-selector style-default${open ? " open" : ""}`}>
      <a
        href="#"
        title="Choose your region"
        className={`current atvi-instrument atvi-instrument-locale-menu-button ${current.country}`}
        aria-expanded={open}
        onClick={(e) => {
          e.preventDefault();
          setOpen((o) => !o);
        }}
      >
        <div className="flag main-flag"></div>
        <div className="region">{current.name}</div>
        <div className="message">Choose your region</div>
      </a>
      <div className="locale-menu" style={open ? { display: "block" } : undefined}>
        <ul className="locale-list">
          {others.map((l) => (
            <li key={l.code} className={`locale-entry loc-${l.code} ${l.country}`}>
              <Link title={l.name} href={l.href} className="locale-link" onClick={() => setOpen(false)}>
                <div className="flag"></div>
                <div className="region">{l.label}</div>
              </Link>
              <hr />
            </li>
          ))}
        </ul>
        <a
          title="Close menu"
          href="#"
          className="close-button"
          onClick={(e) => {
            e.preventDefault();
            setOpen(false);
          }}
        >
          Close menu
        </a>
      </div>
    </div>
  );
}

const noSubscription = () => () => {};

export function SsoLinks({
  labels,
  locale,
}: {
  labels: { logIn?: string; signUp?: string; myAccount?: string; logOut?: string };
  locale?: string;
}) {
  usePathname(); // re-render on client navigation so the links follow the address bar
  const href = useSyncExternalStore(noSubscription, () => window.location.href, () => "");
  const loggedIn = useSyncExternalStore(noSubscription, () => isLoggedIn(document.cookie), () => false);
  const links = href ? ssoLinks(href, locale) : undefined;

  useEffect(() => {
    document.body.classList.toggle("sso-logged-in", loggedIn);
  }, [loggedIn]);

  return (
    <>
      <div className="new-sso-login" style={{ display: "block" }}>
        <a href={links?.logIn} className="log-in-link ps-sso-login">{labels.logIn}</a>
        <a href={links?.myAccount} rel="external" className="my-acc ps-sso-profile">{labels.myAccount}</a>
      </div>
      <div className="new-sso-signUp" style={{ display: "block" }}>
        <a href="#" rel="external" className="sign-up-link ps-sso-newAcct" title="Not available in this demo">{labels.signUp}</a>
        <a href={links?.logOut} rel="external" className="log-out-link ps-sso-logout" onClick={clearSsoCookies}>{labels.logOut}</a>
      </div>
    </>
  );
}
