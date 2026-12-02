"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const DURATION = 600;

type Direction = "next" | "prev";

export function useCarousel(count: number, intervalMs: number) {
  const [active, setActive] = useState(0);
  const [incoming, setIncoming] = useState<number | null>(null);
  const [type, setType] = useState<Direction>("next");
  const [sliding, setSliding] = useState(false);
  const [paused, setPaused] = useState(false);
  const busy = useRef(false);

  const slide = useCallback(
    (to: number, direction: Direction) => {
      if (busy.current || count < 2) return;
      const target = (to + count) % count;
      if (target === active) return;
      busy.current = true;
      setType(direction);
      setIncoming(target);
      requestAnimationFrame(() => requestAnimationFrame(() => setSliding(true)));
      setTimeout(() => {
        setActive(target);
        setIncoming(null);
        setSliding(false);
        busy.current = false;
      }, DURATION);
    },
    [active, count],
  );

  const next = useCallback(() => slide(active + 1, "next"), [active, slide]);
  const prev = useCallback(() => slide(active - 1, "prev"), [active, slide]);
  const go = useCallback((to: number) => slide(to, to > active ? "next" : "prev"), [active, slide]);

  useEffect(() => {
    if (paused || count < 2 || incoming !== null) return;
    const id = setTimeout(next, intervalMs);
    return () => clearTimeout(id);
  }, [paused, count, incoming, intervalMs, next]);

  const edge = type === "next" ? "left" : "right";
  const itemClass = (i: number) => {
    if (i === active) return `item active${sliding ? ` ${edge}` : ""}`;
    if (i === incoming) return `item ${type}${sliding ? ` ${edge}` : ""}`;
    return "item";
  };

  return { current: incoming ?? active, active, itemClass, next, prev, go, setPaused };
}
