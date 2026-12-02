"use client";

import type { RedAlert } from "@/lib/oshp";
import { useCarousel } from "@/lib/useCarousel";

export function GameSelect({ options }: { options: { value: string; label: string; selected: boolean }[] }) {
  const selected = options.find((o) => o.selected)?.value ?? options[0]?.value;
  return (
    <select
      className="game-dropdown"
      defaultValue={selected}
      onChange={(e) => {
        if (e.target.value !== "def") window.open(e.target.value, "_self");
      }}
    >
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}

export function Refresh({ label }: { label?: string }) {
  return <a onClick={() => window.location.reload()}>{label}</a>;
}

export function DynamicAlerts({ alerts }: { alerts: (RedAlert & { href: string })[] }) {
  const { itemClass, next, prev, setPaused } = useCarousel(alerts.length, 5000);
  const control = (side: "left" | "right") => (
    <a
      className={`${side} carousel-control`}
      href="#alert-carousel"
      role="button"
      onClick={(e) => {
        e.preventDefault();
        if (side === "left") prev();
        else next();
      }}
    >
      <span className={`glyphicon glyphicon-chevron-${side}`} aria-hidden="true"></span>
    </a>
  );
  return (
    <div className="alert-bar-dynamic">
      <div className="carousel alertsBox slide" id="alert-carousel" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <div className="row">
          <div className="container">
            <div className="col-xs-12">
              <div className={`carousel-inner${alerts.length > 1 ? " padforarr" : ""}`} role="listbox">
                {alerts.map((alert, i) => (
                  <div key={alert.event} className={itemClass(i)}>
                    <div className="carousel-caption">
                      <div className="visible-sm visible-xs">
                        <p>
                          <a href={alert.href}>{alert.mobile}</a>
                        </p>
                      </div>
                      <div className="visible-lg visible-md">
                        <p>
                          <a href={alert.href}>{alert.desktop}</a>
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              {alerts.length > 1 ? (
                <>
                  {control("left")}
                  {control("right")}
                </>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
