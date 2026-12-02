"use client";

import Link from "next/link";
import { useState } from "react";
import { relFor, type Cslp, type Target } from "@/lib/links";

export interface Game {
  key: string;
  link?: Target;
  cover?: string;
  alt: string;
  gameType: string;
  cslp?: Cslp;
}

export interface Brand {
  value: string;
  label: string;
  other: boolean;
}

export type Sort = "newest" | "oldest" | "a-z" | "z-a";

export interface GamesLabels {
  heading?: string;
  view?: string;
  all?: string;
  sort?: string;
  sorts: Record<Sort, string>;
}

const normalize = (value: string) => value.trim().toLowerCase();
const SORT_CLASS: Record<Sort, string> = { newest: "new-to-old", oldest: "old-to-new", "a-z": "a-to-z", "z-a": "z-to-a" };

function Dropdown({
  className,
  buttonClass,
  label,
  menuClass,
  children,
}: {
  className: string;
  buttonClass: string;
  label: string;
  menuClass?: string;
  children: (close: () => void) => React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className={`${className}${open ? " open" : ""}`}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button className={`btn btn-primary dropdown-toggle btn-sm ${buttonClass}`} type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <span className={buttonClass}>{label}</span>
        <i className="glyphicon glyphicon-chevron-down"></i>
      </button>
      <ul className={`dropdown-menu${menuClass ? ` ${menuClass}` : ""}`}>{children(() => setOpen(false))}</ul>
    </div>
  );
}

export function GamesBrowser({ games, brands, labels }: { games: Game[]; brands: Brand[]; labels: GamesLabels }) {
  const [view, setView] = useState("");
  const [sort, setSort] = useState<Sort>("newest");

  const named = brands.filter((b) => !b.other).flatMap((b) => [normalize(b.value), normalize(b.label)]);
  const matches = (game: Game, brand: Brand) => {
    const type = normalize(game.gameType);
    if (type === normalize(brand.value) || type === normalize(brand.label)) return true;
    return brand.other && !named.includes(type);
  };

  const shownBrands = brands.filter((brand) => games.some((game) => matches(game, brand)));
  const selected = shownBrands.find((brand) => brand.value === view);

  const filtered = selected ? games.filter((game) => matches(game, selected)) : games;
  const visible =
    sort === "oldest"
      ? [...filtered].reverse()
      : sort === "a-z"
        ? [...filtered].sort((a, b) => a.alt.localeCompare(b.alt))
        : sort === "z-a"
          ? [...filtered].sort((a, b) => b.alt.localeCompare(a.alt))
          : filtered;

  const pick = (fn: () => void, close: () => void) => (e: React.MouseEvent) => {
    e.preventDefault();
    fn();
    close();
  };

  return (
    <>
      <div className="view-dropdown">
        <div className="container-fluid all-games filtering article-resource-section-header view-menu">
          <div className="container">
            <div className="col-lg-12">
              <section className="filter-games">
                <div className="m-filters">
                  <span className="view-by">{labels.view}</span>{" "}
                  <Dropdown className="dropdown" buttonClass="view-button" label={selected?.label ?? labels.all ?? ""} menuClass="view-brand">
                    {(close) => (
                      <>
                        {selected ? (
                          <li>
                            <a href="#" onClick={pick(() => setView(""), close)}>{labels.all}</a>
                          </li>
                        ) : null}
                        {shownBrands.map((b) => (
                          <li key={b.value}>
                            <a href="#" onClick={pick(() => setView(b.value), close)}>{b.label}</a>
                          </li>
                        ))}
                      </>
                    )}
                  </Dropdown>{" "}
                  <span className="view-by">{labels.sort}</span>{" "}
                  <Dropdown className="dropdown game" buttonClass="sort-button" label={labels.sorts[sort]}>
                    {(close) =>
                      (Object.keys(labels.sorts) as Sort[]).map((value) => (
                        <li key={value}>
                          <a href="#" className={SORT_CLASS[value]} onClick={pick(() => setSort(value), close)}>
                            {labels.sorts[value]}
                          </a>
                        </li>
                      ))
                    }
                  </Dropdown>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
      <div className="all-games-listing">
        <div className="container-fluid all-games filtering article-resource-section-header">
          <div className="container">
            <div className="col-lg-12">
              <h1 className="games-text">{labels.heading}</h1>
              <section className="filter-games">
                <div className="m-filters"></div>
              </section>
            </div>
          </div>
        </div>
        <div className="article-resource-section container">
          {visible.map((game) => {
            const tile = (
              <>
                <div
                  className="myIcon"
                  role="img"
                  aria-label={game.alt}
                  style={game.cover ? { backgroundImage: `url(${game.cover})` } : undefined}
                  {...game.cslp}
                ></div>
                <p>{game.gameType}</p>
              </>
            );
            return (
              <div key={game.key} className="article-resource-block col-lg-15 col-md-3 col-xs-6 thumb">
                {game.link ? (
                  <Link href={game.link.href} target={game.link.target} rel={relFor(game.link)}>
                    {tile}
                  </Link>
                ) : (
                  tile
                )}
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
