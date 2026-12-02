/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { localizedPath } from "@/lib/locale";
import type { RequestContext } from "@/lib/request";
import type { SiteFooter } from "@/lib/types";
import "./cs-footer.css";

const FOOTER_DAM = "https://support.activision.com/content/dam/atvi/support/common/footer";
const RATINGS = [
  { href: "http://www.esrb.org", src: "esrb-rating.png", alt: "ESRB Ratings" },
  { href: "http://usk.de", src: "usk-18.png", alt: "USK 18" },
  { href: "http://www.pegi.info/", src: "pegionline.png", alt: "PEGI Online" },
  { href: "http://www.pegi.info/", src: "pegi-18.png", alt: "PEGI 18" },
];

function Ratings({ sealHref }: { sealHref: string }) {
  return (
    <>
      {RATINGS.map((r) => (
        <a key={r.src} href={r.href}>
          <img alt={r.alt} src={`/aem/${r.src}`} />
        </a>
      ))}
      <a href={sealHref} target="_blank">
        <img alt="ESRB Privacy Certified" src={`${FOOTER_DAM}/privacy-certified-global-seal.png`} />
      </a>
    </>
  );
}

const COLUMNS = ["first", "second", "third"] as const;

export function Footer({ ctx, footer }: { ctx: RequestContext; footer?: SiteFooter }) {
  if (!footer) return null;
  const $ = footer.$;
  const follow = (Heading: "h4" | "h2", logoId?: string) => (
    <>
      <Heading>
        <span {...$?.follow_atvi_label}>{footer.follow_atvi_label}</span>
      </Heading>
      <ul>
        <li>
          <a href="https://www.facebook.com/Activision/" className="fb desert-high-contrast-img" aria-label="Facebook"></a>
        </li>
        <li>
          <a href="https://www.twitter.com/atviassist" className="twitter desert-high-contrast-img" aria-label="Twitter"></a>
        </li>
      </ul>
      <Link href={localizedPath(ctx, "/")} id={logoId}>
        <img src="/aem/atvilogo-wht-footer.png" width={200} alt="Activision" className="desert-high-contrast-img" />
      </Link>
      <p {...$?.copyright_label}>{footer.copyright_label}</p>
    </>
  );

  return (
    <div className="cs-footer">
      <footer>
        <div className="container-fluid support-footer">
          <div className="container">
            <div className="row">
              {COLUMNS.map((col) => (
                <div key={col} className="col-xs-12 col-sm-3 col-md-2 footer-left">
                  <h4 {...$?.[`${col}_col_label`]}>{footer[`${col}_col_label`]}</h4>
                  <ul>
                    {(footer[`${col}_col_nav_labels`] ?? []).map((label, i) => {
                      const url = footer[`${col}_col_url`]?.[i];
                      return (
                        <li key={i}>
                          <Link
                            href={url ? localizedPath(ctx, url) : "#"}
                            rel="external"
                            data-track={footer[`${col}_col_track`]?.[i]}
                            {...$?.[`${col}_col_nav_labels__${i}`]}
                          >
                            {label}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
              <div className="hidden-xs col-xs-6 col-sm-3 col-md-3 footer-right legal-notification pull-left">
                <Ratings sealHref="http://www.esrb.org/confirm/activision-confirmation.jsp" />
              </div>
              <div className="hidden-xs col-xs-12 col-md-3 footer-right notify-cookie">{follow("h4")}</div>
            </div>
            <div className="container">
              <div className="row visible-xs certs-container">
                <div className="col-xs-12 footer-right legal-notification">
                  <Ratings sealHref="http://www.esrb.org/confirm/activision-confirmation.aspx" />
                </div>
                <div className=" col-xs-12 footer-right notify-cookie">{follow("h2", "footer_logo_header")}</div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
