import { useEffect, useState } from "react";

/* Live clock string for a time zone */
export function useClock(timeZone) {
  const fmt = () => new Date().toLocaleTimeString("en-US", { timeZone, hour: "2-digit", minute: "2-digit", second: "2-digit" });
  const [t, setT] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 1000);
    return () => clearInterval(id);
  }, [timeZone]);
  return t;
}

/* Header hides on scroll down, returns on scroll up */
export function useHideOnScroll() {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      setHidden(y > last && y > 80);
      last = y;
    };
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return hidden;
}

/* Fade-up for every .rv element once it enters the viewport */
export function useReveal(enabled, key) {
  useEffect(() => {
    if (!enabled) return;
    const check = () => {
      const limit = window.innerHeight * 0.95;
      document.querySelectorAll(".rv:not(.in)").forEach(el => {
        if (el.getBoundingClientRect().top < limit) el.classList.add("in");
      });
    };
    const id = setTimeout(check, 0);
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      clearTimeout(id);
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, [enabled, key]);
}
