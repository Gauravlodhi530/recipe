import React from "react";
import SEOHead from "./SEOHead";

const PageShell = ({
  eyebrow,
  title,
  subtitle,
  path,
  description,
  lastUpdated = "December 26, 2026",
  noIndex = false,
  children,
}) => {
  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <SEOHead
        title={title}
        description={description || subtitle}
        path={path}
        noIndex={noIndex}
      />

      <header className="mb-8 pb-6 border-b border-[#E5E0D5]">
        {eyebrow && (
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E65100]">
            {eyebrow}
          </span>
        )}
        <h1
          className="text-3xl sm:text-4xl font-bold text-[#1F2937] mt-1 mb-2"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          {title}
        </h1>
        {subtitle && <p className="text-[#4B5563] text-base leading-relaxed">{subtitle}</p>}
        <p className="text-xs text-[#6B7280] mt-3">Last updated: {lastUpdated}</p>
      </header>

      <div className="bg-white rounded-2xl border border-[#E5E0D5] p-6 sm:p-10 space-y-6 text-[#374151] leading-relaxed">
        {children}
      </div>
    </article>
  );
};

export default PageShell;
