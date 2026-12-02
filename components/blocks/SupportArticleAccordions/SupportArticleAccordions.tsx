"use client";
/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import { image } from "@/lib/links";
import type { SupportArticleAccordionsBlock } from "@/lib/types";
import "./support-article-accordions.css";

export function SupportArticleAccordions({ block }: { block: SupportArticleAccordionsBlock }) {
  const [open, setOpen] = useState<number | null>(null);
  const toggle = (i: number) => setOpen((current) => (current === i ? null : i));

  return (
    <div id="entry-block">
      {(block.items ?? []).map((item, i) => (
        <div
          key={i}
          className="entry"
          tabIndex={0}
          aria-expanded={open === i}
          onClick={(event) => {
            if (!(event.target as HTMLElement).closest(".answer")) toggle(i);
          }}
          onKeyDown={(event) => {
            if (event.key !== "Enter" || (event.target as HTMLElement).closest(".answer-txt a")) return;
            event.preventDefault();
            toggle(i);
          }}
        >
          <div className="sprt-faq">
            <div className="sprt-faq-inner">
              <div className={`question${open === i ? " active" : ""}`}>
                <div className="desktop" {...item.$?.header}>{item.header}</div>
              </div>
              <div className="answer" style={open === i ? { display: "block" } : undefined}>
                <div className="answer-txt" dangerouslySetInnerHTML={{ __html: item.entry_text2 ?? "" }} {...item.$?.entry_text2} />
                {item.image ? (
                  <div className="img-entry">
                    <img src={image(item.image, { width: 1170 })} alt={item.alt ?? ""} loading="lazy" {...item.$?.image} />
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
