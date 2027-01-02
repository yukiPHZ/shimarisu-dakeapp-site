(function () {
  "use strict";

  const projectId = "dake_shimarisu";
  const runtime = window.MarketObserverRuntimePackage;
  const observer = window.MarketObserver;
  const profile = runtime?.profiles?.[projectId];
  const storeProductCtaIds = new Map([["SHIMARISU_v2", "shimarisu_v2_store"]]);

  if (!runtime || !observer || !profile) return;
  if (profile.transport_policy !== "no_send") {
    window.MarketObserverConsent?.mount({ locale: "ja", privacyUrl: "https://peakheadz.com/privacy/" });
  }
  observer.init({
    projectId,
    measurementId: profile.measurement_id,
    profile,
    profileHash: runtime.profileHashes[projectId],
    runtimeSchema: runtime.runtimeSchema,
    runtimeSchemaHash: runtime.runtimeSchemaHash,
  });
  observer.trackPageView();

  function createActionToken(prefix) {
    if (window.crypto?.randomUUID) return window.crypto.randomUUID();
    const randomPart = window.crypto?.getRandomValues
      ? Array.from(window.crypto.getRandomValues(new Uint32Array(4)), (value) => value.toString(16)).join("")
      : Math.random().toString(36).slice(2);
    return `${prefix || "cta"}-${Date.now().toString(36)}-${randomPart}`;
  }

  function storeCtaTarget(anchor) {
    if (!anchor || typeof anchor.getAttribute !== "function") return null;
    const href = anchor.getAttribute("href") || "";
    if (!href) return null;
    let url;
    try {
      url = new URL(href, "https://shimarisu.dakeapp.com/");
    } catch (_error) {
      return null;
    }
    if (url.hostname.toLowerCase() !== "store.dakeapp.com") return null;
    if (url.pathname !== "/product/" && url.pathname !== "/product") return null;
    const ctaId = storeProductCtaIds.get(url.searchParams.get("id") || "");
    if (!ctaId) return null;
    const ctaGroup = typeof anchor.closest === "function"
      ? (anchor.closest(".site-header") ? "header"
        : anchor.closest(".hero") ? "hero"
          : anchor.closest(".guide-cta-box") ? "guide"
            : "content")
      : "content";
    return { ctaId, ctaGroup };
  }

  if (window.document && typeof window.document.addEventListener === "function") {
    window.document.addEventListener("click", (event) => {
      const target = event && event.target;
      const anchor = target && typeof target.closest === "function" ? target.closest("a[href]") : null;
      const cta = storeCtaTarget(anchor);
      if (!cta) return;
      try {
        observer.track("cta_click", {
          cta_id: cta.ctaId,
          cta_group: cta.ctaGroup,
          destination_type: "internal",
        }, { actionToken: createActionToken("cta") });
      } catch (_error) {
        // Navigation remains native.
      }
    }, true);
  }
})();

