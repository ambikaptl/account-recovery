/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { aemLink, image, relFor } from "@/lib/links";
import type { RequestContext } from "@/lib/request";
import type { CfSixModulesBlock } from "@/lib/types";
import "./cf-six-modules.css";

export function CfSixModules({ ctx, block }: { ctx: RequestContext; block: CfSixModulesBlock }) {
  return (
    <div className="cf-six-modules">
      <div className={block.theme === "light" ? "light" : "dark"}>
        <div className={`container hp-modules ${block.orientation === "landscape" ? "landscape" : "portrait"}`}>
          <ul {...block.$?.items}>
            {(block.items ?? []).map((item, i) => {
              const link = aemLink(ctx, item.url, item.ext_url, item.separate_tab);
              const content = (
                <>
                  {item.title ? <p {...item.$?.title}>{item.title}</p> : null}
                  <div>
                    <img src={image(item.entry_image, { width: 734 })} alt={item.alt ?? ""} loading="lazy" {...item.$?.entry_image} />
                  </div>
                </>
              );
              return (
                <li key={i}>
                  {link ? (
                    <Link href={link.href} target={link.target} rel={relFor(link)}>
                      {content}
                    </Link>
                  ) : (
                    content
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
