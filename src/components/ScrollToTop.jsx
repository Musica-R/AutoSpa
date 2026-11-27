import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

/* Every time the page changes (navbar, footer, buttons) start from the top.
   "instant" overrides the smooth scrolling set on <html>. */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) return el.scrollIntoView();
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, hash]);

  return null;
}
