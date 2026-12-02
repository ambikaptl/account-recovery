"use client";

import type { HTMLAttributes, MouseEvent } from "react";

function setOpen(panel: HTMLElement, open: boolean) {
  panel.classList.toggle("in", open);
  panel.style.removeProperty("height");
  panel.setAttribute("aria-expanded", String(open));
  document.querySelectorAll(`[data-toggle="collapse"][href="#${panel.id}"], [data-toggle="collapse"][data-target="#${panel.id}"]`).forEach((link) => {
    link.classList.toggle("collapsed", !open);
    link.setAttribute("aria-expanded", String(open));
  });
}

function toggleCollapse(event: MouseEvent) {
  const link = (event.target as Element).closest<HTMLElement>('[data-toggle="collapse"]');
  const selector = link?.dataset.target ?? link?.getAttribute("href");
  const panel = selector?.startsWith("#") ? document.querySelector<HTMLElement>(selector) : null;
  if (!link || !panel) return;
  event.preventDefault();
  const open = !panel.classList.contains("in");
  if (open && link.dataset.parent) {
    document.querySelectorAll<HTMLElement>(`${link.dataset.parent} .collapse.in`).forEach((other) => setOpen(other, false));
  }
  setOpen(panel, open);
}

export function HtmlContent({ as: Tag = "div", html, ...props }: HTMLAttributes<HTMLElement> & { as?: "div" | "section"; html: string }) {
  return <Tag {...props} onClick={toggleCollapse} dangerouslySetInnerHTML={{ __html: html }} />;
}
