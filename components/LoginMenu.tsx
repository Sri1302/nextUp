"use client";

import { useEffect, useRef, useState } from "react";

// "Log in" in the top bar asks who you are first: creators sign in with YouTube access
// (to sync their channel), fans sign in with just their Google profile to vote.
export default function LoginMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  return (
    <div className="login-menu" ref={ref}>
      <button type="button" className="lp-link nav-login" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        Log in
      </button>
      {open && (
        <div className="login-pop" role="menu">
          <a role="menuitem" href="/auth/google?intent=creator&returnTo=%2Fdashboard">
            <b>I&apos;m a creator</b>
            <span>Manage my page and ideas</span>
          </a>
          <a role="menuitem" href="/auth/google?intent=fan&returnTo=%2Fexplore">
            <b>I&apos;m a fan</b>
            <span>Vote on what creators make next</span>
          </a>
        </div>
      )}
    </div>
  );
}
