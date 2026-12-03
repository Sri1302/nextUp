"use client";

import { useEffect, useState } from "react";

// "Claim your page" in the top bar. Hidden while the hero's own claim bar is on screen
// (so it isn't shown twice), then slides in once the visitor scrolls past it.
export default function NavClaim() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("claim");
    if (!hero) return setShow(true);
    const io = new IntersectionObserver(([e]) => setShow(!e.isIntersecting), { rootMargin: "-35% 0px 0px 0px" });
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  return (
    <a href="#claim" className={`lp-pill nav-claim${show ? " show" : ""}`} aria-hidden={!show} tabIndex={show ? 0 : -1}>
      Claim <span className="hide-xs">your&nbsp;</span>page
    </a>
  );
}
