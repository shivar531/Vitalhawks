import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Scrolls to the top on every page change. If the URL has a #section
// (for example /#crm-abm-creatives), scrolls to that section instead,
// retrying briefly while lazy-loaded pages finish rendering.
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      let tries = 0;
      let timer;
      const tryScroll = () => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "instant", block: "start" });
        } else if (tries++ < 20) {
          timer = setTimeout(tryScroll, 100);
        }
      };
      tryScroll();
      return () => clearTimeout(timer);
    }
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [pathname, hash]);

  return null;
}
