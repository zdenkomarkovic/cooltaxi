"use client";

import { useEffect } from "react";

// Salje GA4 dogadjaje za klikove na pozive, Viber i dugmad za aplikaciju.
// Dogadjaji: phone_click, viber_click, app_store_click
export default function ContactTracking() {
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target instanceof Element ? e.target.closest("a[href]") : null;
      if (!a || typeof window.gtag !== "function") return;
      const href = a.getAttribute("href") || "";
      let name = null;
      if (href.startsWith("tel:")) name = "phone_click";
      else if (href.startsWith("viber:")) name = "viber_click";
      else if (/play\.google\.com|apps\.apple\.com/.test(href))
        name = "app_store_click";
      if (!name) return;
      window.gtag("event", name, {
        link_url: href,
        page_path: window.location.pathname,
      });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
