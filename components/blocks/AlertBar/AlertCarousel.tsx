"use client";

import Link from "next/link";
import { relFor, type Cslp, type Target } from "@/lib/links";
import { useCarousel } from "@/lib/useCarousel";

export interface AlertSlide {
  message: string;
  learnMore?: string;
  link?: Target;
  color?: string;
  underline?: boolean;
  cslp?: { message?: Cslp; learnMore?: Cslp };
}

export function AlertCarousel({ color, alerts, cslp }: { color?: string; alerts: AlertSlide[]; cslp?: Cslp }) {
  const { active, itemClass, next, setPaused } = useCarousel(alerts.length, 8000);
  return (
    <div
      className="carousel slide alertsBox-c"
      id="alert-carousel"
      style={color ? { backgroundColor: color } : undefined}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      {...cslp}
    >
      <div className="row">
        <div className="container pad-left-0">
          <div className="col-xs-12 pad-left-0">
            <div className="carousel-inner" role="listbox">
              {alerts.map((alert, i) => {
                const text = (
                  <p id={i === active ? "alertBar" : undefined}>
                    <span {...alert.cslp?.message}>{alert.message}</span>
                    {alert.link ? (
                      <span className={alert.underline ? "underlined" : ""} {...alert.cslp?.learnMore}>
                        {alert.learnMore}
                      </span>
                    ) : null}
                  </p>
                );
                return (
                  <div key={i} className={`${itemClass(i)}${alert.link ? "" : " padded"}`}>
                    <div className="carousel-caption">
                      <div className="visible-lg visible-md visible-sm visible-xs">
                        {alert.link ? (
                          <Link href={alert.link.href} target={alert.link.target} rel={relFor(alert.link)} style={{ color: alert.color }}>
                            {text}
                          </Link>
                        ) : (
                          text
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            {alerts.length > 1 ? (
              <a
                className="right carousel-control"
                href="#alert-carousel"
                role="button"
                onClick={(e) => {
                  e.preventDefault();
                  next();
                }}
              >
                <span aria-hidden="true" className="glyphicon glyphicon-chevron-right"></span>
                <span className="sr-only">Next</span>
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
