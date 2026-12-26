import React from "react";
import { Link } from "react-router-dom";
import { Clock, BookOpen } from "lucide-react";
import { cookingGuides } from "../data/guides";
import { FALLBACK_IMAGE } from "../utils/recipeImages";
import SEOHead from "../components/SEOHead";

const Guides = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <SEOHead
        title="Cooking Guides & Indian Kitchen Tips"
        description="Practical guides on making soft chapati, fluffy basmati rice, homemade paneer, dosa batter, essential Indian spices and balancing curries."
        path="/guides"
      />

      <header className="mb-10">
        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E65100]">
          Learn &amp; Cook Better
        </span>
        <h1
          className="text-3xl sm:text-4xl font-bold text-[#1F2937] mt-1"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          Cooking Guides &amp; Kitchen Basics
        </h1>
        <p className="text-[#4B5563] mt-2 max-w-2xl">
          Straightforward articles focused on everyday Indian vegetarian cooking
          techniques—no fluff, just practical steps you can use tonight.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cookingGuides.map((guide) => (
          <article
            key={guide.slug}
            className="bg-white rounded-xl border border-[#E5E0D5] overflow-hidden flex flex-col hover:border-[#2E7D32]/50 hover:shadow-sm transition-all"
          >
            <Link
              to={`/guides/${guide.slug}`}
              className="aspect-[16/10] block overflow-hidden bg-[#EDF5EC]"
            >
              <img
                src={guide.image || FALLBACK_IMAGE}
                alt={guide.imageAlt}
                loading="lazy"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                onError={(e) => {
                  e.currentTarget.src = FALLBACK_IMAGE;
                }}
              />
            </Link>
            <div className="p-5 flex flex-col flex-1">
              <div className="flex items-center gap-3 text-xs text-[#6B7280] mb-2">
                <span className="font-semibold text-[#E65100]">{guide.category}</span>
                <span className="inline-flex items-center gap-1">
                  <Clock size={12} aria-hidden="true" />
                  {guide.readTime}
                </span>
              </div>
              <h2
                className="text-xl font-bold text-[#1F2937] leading-snug mb-2"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                <Link
                  to={`/guides/${guide.slug}`}
                  className="hover:text-[#2E7D32] transition-colors"
                >
                  {guide.title}
                </Link>
              </h2>
              <p className="text-sm text-[#4B5563] line-clamp-3 flex-1">
                {guide.summary}
              </p>
              <Link
                to={`/guides/${guide.slug}`}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2E7D32] hover:text-[#1B5E20]"
              >
                <BookOpen size={15} aria-hidden="true" />
                Read Guide →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Guides;
