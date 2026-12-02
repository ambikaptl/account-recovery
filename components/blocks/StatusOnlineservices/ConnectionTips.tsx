"use client";

import { useCarousel } from "@/lib/useCarousel";

export function ConnectionTips({ title, slides }: { title?: string; slides: { image?: string; caption?: string }[] }) {
  const { current, itemClass, next, prev, go, setPaused } = useCarousel(slides.length, 5000);
  const control = (side: "left" | "right") => (
    <a
      className={`${side} carousel-control`}
      href="#carousel-example-generic"
      role="button"
      onClick={(e) => {
        e.preventDefault();
        if (side === "left") prev();
        else next();
      }}
    >
      <span aria-hidden="true" className={`glyphicon glyphicon-chevron-${side}`}></span>
    </a>
  );
  return (
    <>
      <h3>{title}</h3>
      <div className="col-lg-12 col-md-12 col-sm-12 col-xs-12 tipBox gbord" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <div className="carousel slide" id="carousel-example-generic">
          <ol className="carousel-indicators">
            {slides.map((_, i) => (
              <li key={i} className={i === current ? "active" : undefined} onClick={() => go(i)}></li>
            ))}
          </ol>
          <div className="carousel-inner" role="listbox">
            {slides.map((slide, i) => (
              <div key={i} className={itemClass(i)}>
                <img alt="..." src={slide.image} />
                <div className="carousel-caption">{slide.caption}</div>
              </div>
            ))}
          </div>
        </div>
        {control("left")}
        {control("right")}
      </div>
    </>
  );
}
