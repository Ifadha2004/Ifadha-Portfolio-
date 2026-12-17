import React from "react";

/** Infinite marquee. Content is rendered twice for a seamless loop. */
export default function Marquee({ items, reverse = false, className = "", render }) {
  const row = (hidden) => items.map((it, i) => (
    <React.Fragment key={`${hidden ? "b" : "a"}${i}`}>{render(it, i)}</React.Fragment>
  ));
  return (
    <div className={`marquee ${reverse ? "reverse" : ""} ${className}`} aria-hidden="true">
      <div className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
