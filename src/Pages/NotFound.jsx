import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import SEOHead from "../components/SEOHead";

const NotFound = () => {
  return (
    <section className="max-w-2xl mx-auto px-4 sm:px-6 py-24 text-center">
      <SEOHead
        title="Page Not Found (404)"
        description="The page you requested could not be found."
        path="/404"
        noIndex={true}
      />
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#E65100] mb-2">
        Error 404
      </p>
      <h1
        className="text-4xl sm:text-5xl font-bold text-[#1F2937] mb-4"
        style={{ fontFamily: "var(--font-heading)" }}
      >
        We couldn&apos;t find that page
      </h1>
      <p className="text-[#4B5563] mb-8 leading-relaxed">
        The link may be outdated or mistyped. Explore our published vegetarian
        recipes or return to the homepage to continue cooking.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#2E7D32] hover:bg-[#1B5E20] text-white text-sm font-semibold transition-colors"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Back to Home
        </Link>
        <Link
          to="/recipes"
          className="px-5 py-2.5 rounded-lg bg-white border border-[#E5E0D5] hover:border-[#2E7D32] text-[#1F2937] text-sm font-semibold transition-colors"
        >
          Browse All Recipes
        </Link>
      </div>
    </section>
  );
};

export default NotFound;
