import React, { useEffect, useRef } from "react";
import { siteConfig } from "../data/siteConfig";
import { evaluateAdEligibility } from "../utils/adEligibility";

/**
 * Policy-safe AdSlot wrapper.
 * Renders NOTHING when:
 * - Page is not explicitly eligible
 * - Master kill-switch siteConfig.ads.enabled is false
 * - siteConfig.ads.clientId is empty
 * - Content is draft, loading, empty, error, or user-submitted
 *
 * Cleans up safely on unmount / client-side route transitions.
 */
const AdSlot = ({
  slotId = "",
  pathname = "",
  pageType = "other",
  content = null,
  isLoading = false,
  hasError = false,
  isEmpty = false,
  hasSearchQuery = false,
  className = "",
}) => {
  const insRef = useRef(null);
  const evaluation = evaluateAdEligibility({
    pathname,
    pageType,
    content,
    isLoading,
    hasError,
    isEmpty,
    hasSearchQuery,
  });

  useEffect(() => {
    if (!evaluation.eligible || !slotId || !siteConfig.ads.clientId) return;

    const currentEl = insRef.current;
    if (!currentEl) return;

    // Push only when the global AdSense script is actually present and slot is not already loaded.
    if (
      typeof window !== "undefined" &&
      Array.isArray(window.adsbygoogle) &&
      !currentEl.getAttribute("data-adsbygoogle-status")
    ) {
      try {
        window.adsbygoogle.push({});
      } catch {
        // Ignore duplicate push attempts cleanly
      }
    }

    return () => {
      if (currentEl) {
        currentEl.innerHTML = "";
      }
    };
  }, [evaluation.eligible, slotId, pathname]);

  if (!evaluation.eligible || !slotId || !siteConfig.ads.clientId) {
    return null;
  }

  return (
    <aside
      aria-label="Advertisement"
      className={`my-8 py-4 border-y border-[#E5E0D5] text-center ${className}`}
    >
      <p className="text-[11px] tracking-widest uppercase text-[#6B7280] mb-2">
        Advertisement
      </p>
      <ins
        ref={insRef}
        className="adsbygoogle block"
        style={{ display: "block", minHeight: "90px" }}
        data-ad-client={siteConfig.ads.clientId}
        data-ad-slot={slotId}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
};

export default AdSlot;
