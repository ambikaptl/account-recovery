"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { relFor, type Cslp, type Target } from "@/lib/links";
import { useCarousel } from "@/lib/useCarousel";

export interface HeroCta extends Target {
  icon?: string;
  text?: string;
  cslp?: Cslp;
}

export interface HeroSlide {
  heroImage?: string;
  logoImage?: string;
  title?: string;
  alt?: string;
  ctas: HeroCta[];
  cslp?: { item?: Cslp; logo?: Cslp; title?: Cslp };
}

export function HeroCarousel({ slides }: { slides: HeroSlide[] }) {
  const { current, active, itemClass, next, prev, go, setPaused } = useCarousel(slides.length, 5000);
  if (!slides.length) return null;

  return (
    <div className="cf-carousel">
      <div
        id="carousel-example-generic"
        className="carousel slide"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="carousel-inner" role="listbox">
          {slides.map((slide, i) => (
            <div
              key={i}
              id={`banner-${i + 1}`}
              className={itemClass(i)}
              aria-hidden={i !== active}
              style={slide.heroImage ? { backgroundImage: `url(${slide.heroImage})` } : undefined}
              {...slide.cslp?.item}
            >
              <div className="carousel-caption container">
                <div className="hero-support-banner">
                  {slide.logoImage ? (
                    <img src={slide.logoImage} alt={slide.alt ?? slide.title ?? ""} {...slide.cslp?.logo} />
                  ) : slide.title ? (
                    <h2 {...slide.cslp?.title}>{slide.title}</h2>
                  ) : null}
                </div>
                <div className="col-xs-12 help-cta">
                  {slide.ctas.map((cta, j) => (
                    <Link key={j} href={cta.href} target={cta.target} rel={relFor(cta)} tabIndex={i === active ? undefined : -1}>
                      {cta.icon ? <img src={cta.icon} className="img-responsive" alt="" /> : null}
                      {cta.text ? <p {...cta.cslp}>{cta.text}</p> : null}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        {slides.length > 1 ? (
          <>
            <ol className="carousel-indicators">
              {slides.map((_, i) => (
                <li key={i} className={i === current ? "active" : undefined} role="button" aria-label={`Go to slide ${i + 1}`} onClick={() => go(i)}></li>
              ))}
            </ol>
            <a
              className="left carousel-control"
              href="#carousel-example-generic"
              role="button"
              onClick={(e) => {
                e.preventDefault();
                prev();
              }}
            >
              <span className="glyphicon glyphicon-chevron-left" aria-hidden="true"></span>
              <span className="sr-only">Previous</span>
            </a>
            <a
              className="right carousel-control"
              href="#carousel-example-generic"
              role="button"
              onClick={(e) => {
                e.preventDefault();
                next();
              }}
            >
              <span className="glyphicon glyphicon-chevron-right" aria-hidden="true"></span>
              <span className="sr-only">Next</span>
            </a>
          </>
        ) : null}
      </div>
    </div>
  );
}
