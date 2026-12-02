"use client";
import { useState, type ReactNode } from "react";

export function Pagination({ pages }: { pages: ReactNode[] }) {
  const [current, setCurrent] = useState(1);
  const count = pages.length;

  const item = (page: number, label: ReactNode, className: string, active = false) => (
    <li key={`${className}-${label}`} className={className}>
      <a
        href="#"
        data-page={page}
        className={active ? "active" : undefined}
        onClick={(event) => {
          event.preventDefault();
          setCurrent(page);
        }}
      >
        {label}
      </a>
    </li>
  );

  return (
    <>
      <ul id="divHolder">
        {pages.map((page, i) => (
          <div key={i} id={String(i + 1)} className={i + 1 === current ? "active" : "inactive"}>
            {page}
          </div>
        ))}
      </ul>
      <ul className="pagination" id="pages">
        {count > 1 ? (
          <>
            {item(1, "First", "d-o")}
            {current > 1 ? item(current - 1, "Previous", "prev") : null}
            {Array.from({ length: count }, (_, i) => item(i + 1, i + 1, "d-o", i + 1 === current))}
            {current !== count ? item(current + 1, "Next", "next") : null}
            {current !== count ? item(count, "Last", "d-o") : null}
          </>
        ) : null}
      </ul>
    </>
  );
}
