import { useCurrentVideo } from "./VideoModal.jsx";
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { SITE, NAV } from "../data.js";
import { useClock, useHideOnScroll } from "../hooks.js";

export default function Header({ isHome }) {
  const current = useCurrentVideo();
  const clock = useClock(SITE.timeZone);
  const hidden = useHideOnScroll();
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();

  useEffect(() => setOpen(false), [pathname, hash]);
  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
  }, [open]);

  return (
    <>
      <header className={`site-header${isHome && current ? " home" : ""}${hidden && !open ? " hide" : ""}`}>
        <Link className="brand" to="/">{SITE.name}®</Link>
        <div className="hdr-right">
          <nav className="hdr-nav">
            {NAV.map(n => (
              <NavLink key={n.to} to={n.to} end className={({ isActive }) => (isActive && !n.to.includes("#") ? "on" : "")}>
                {n.label}
              </NavLink>
            ))}
          </nav>
          <span className="clock">{clock}</span>
          <a className="hdr-mail" href={`mailto:${SITE.email}`}>{SITE.email}</a>
          <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(o => !o)}>
            <i /><i />
          </button>
        </div>
      </header>

      <div className="mobile-menu" aria-hidden={!open}>
        {NAV.map(n => <Link key={n.to} to={n.to}>{n.label}</Link>)}
        <span className="clock">{clock}</span>
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
      </div>
    </>
  );
}
