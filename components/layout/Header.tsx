/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { hiddenParams, localizedPath } from "@/lib/locale";
import type { RequestContext } from "@/lib/request";
import type { SiteHeader } from "@/lib/types";
import { LocaleSelector, NavbarToggle, SsoLinks } from "./HeaderMenu";
import "./locale-selector.css";
import "./cs-header.css";

const COUNTRY: Record<string, string> = { "en-gb": "UK", "es-ar": "ES", "nb-no": "NO", "ko-kr": "KO", "ja-jp": "JA", "zh-cn": "CN", "zh-tw": "TW" };
const countryOf = (code = "") => COUNTRY[code] ?? code.split("-")[1]?.toUpperCase() ?? "";

export function Header({ ctx, header, pathname }: { ctx: RequestContext; header?: SiteHeader; pathname: string }) {
  const $ = header?.$;
  const labels = header?.nav_labels ?? [];
  const current = ctx.locales.find((l) => l.code === ctx.locale);
  console.log(header)
  return (
    <div className="cs-header">
      <a className="skip-main" href="#main">Skip to main content</a>
      <header role="banner" aria-label="Site header with navigation and sign-in options">
        <nav className="navbar navbar-inverse" data-region={ctx.locale}>
          <div className="container">
            <div className="row new-sso-nav">
              <div className="col-xs-6"></div>
              <div className="col-xs-12 pull-right cs-sso">
                <div className="new-sso-region">
                  <LocaleSelector
                    current={{ name: current?.name ?? "", country: countryOf(ctx.locale) }}
                    locales={ctx.locales.map((l) => ({
                      code: l.code,
                      name: l.name,
                      country: countryOf(l.code),
                      href: localizedPath(ctx, pathname, l.code),
                      selected: l.code === ctx.locale,
                    }))}
                  />
                </div>
                <SsoLinks
                  labels={{ logIn: header?.log_in_label, signUp: header?.sign_up_label, myAccount: header?.my_account_label, logOut: header?.log_out_label }}
                  locale={ctx.locale}
                />
              </div>
            </div>

            <NavbarToggle
              brand={
                <Link className="navbar-brand" href={localizedPath(ctx, "/")}>
                  <img src="/aem/atvilogo-wht.png" className="desert-high-contrast-img" alt="Activision" />
                </Link>
              }
            >
              <ul className="nav navbar-nav navbar-left">
                {labels.map((label, i) => {
                  const url = header?.nav_urls_label?.[i];
                  const position = i === labels.length - 1 ? "game-support" : i > 0 ? "contact-us" : "";
                  return (
                    <li key={i} className={position}>
                      <Link
                        href={url ? localizedPath(ctx, url) : "#"}
                        rel="external"
                        className={i === 0 ? "active" : undefined}
                        data-track={header?.nav_track_labels?.[i]}
                        {...$?.[`nav_labels__${i}`]}
                      >
                        {label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <form className="navbar-form navbar-right" action={localizedPath(ctx, "/search").split("?")[0]} method="get" role="search">
                {hiddenParams(ctx).map(([name, value]) => (
                  <input key={name} type="hidden" name={name} value={value} />
                ))}
                <div className="input-group-btn" style={{ width: "auto" }}>
                  <input
                    className="form-control search-global-large ui-autocomplete-input"
                    id="search-global-input-large"
                    name="q"
                    placeholder={header?.search_label || "Search"}
                    type="text"
                    autoComplete="off"
                    {...$?.search_label}
                  />
                  <button className="btn btn-default" aria-label="Search">
                    <i className="glyphicon glyphicon-search"></i>
                  </button>
                </div>
              </form>
            </NavbarToggle>
          </div>
        </nav>
      </header>
    </div>
  );
}
