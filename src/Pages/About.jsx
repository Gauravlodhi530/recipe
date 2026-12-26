import React from "react";
import { Link } from "react-router-dom";
import PageShell from "../components/PageShell";
import { IMAGES, FALLBACK_IMAGE } from "../utils/recipeImages";
import { siteConfig } from "../data/siteConfig";

export default function About() {
  return (
    <PageShell
      eyebrow="Our Mission"
      title="About Foodie"
      subtitle="A practical vegetarian recipe platform focused on clear instructions, everyday Indian kitchens and honest publishing."
      path="/about"
    >
      <div className="grid md:grid-cols-2 gap-6 items-center">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-[#1F2937]" style={{ fontFamily: "var(--font-heading)" }}>
            Why We Built Foodie
          </h2>
          <p>
            <strong>{siteConfig.name}</strong> was created to make everyday
            vegetarian cooking simpler and more dependable. Too many online
            recipe pages bury measurements under long filler stories or fail to
            explain what a dish should look and feel like while cooking.
          </p>
          <p>
            Our library covers classic North Indian curries, South Indian
            breakfasts, street food made cleanly at home, quick weekday meals
            under 30 minutes and traditional festive sweets—all written in
            straightforward Indian English.
          </p>
        </div>
        <div className="rounded-xl overflow-hidden border border-[#E5E0D5] aspect-[4/3] bg-[#EDF5EC]">
          <img
            src={IMAGES.aboutBoard}
            alt="Fresh vegetables and herbs arranged on a wooden cutting board"
            className="w-full h-full object-cover"
            onError={(e) => { e.currentTarget.src = FALLBACK_IMAGE; }}
          />
        </div>
      </div>

      <section>
        <h2 className="text-xl font-bold text-[#1F2937] mb-2" style={{ fontFamily: "var(--font-heading)" }}>
          How Content Is Created &amp; Reviewed
        </h2>
        <p>
          Every public recipe on Foodie is stored directly in our structured
          editorial catalog so it loads cleanly for every visitor without
          requiring browser storage or accounts. Draft recipes remain
          unpublished until manually checked for ingredient accuracy, sensible
          cooking cues and complete step-by-step guidance.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-[#1F2937] mb-2" style={{ fontFamily: "var(--font-heading)" }}>
          Ownership &amp; Transparency
        </h2>
        <p>
          Published under <strong>{siteConfig.owner.publisherName}</strong>.
          {!siteConfig.owner.contactEmail && (
            <span className="block mt-2 text-sm bg-[#FEF3C7] text-[#92400E] px-3 py-2 rounded-lg">
              Owner Action Required: Add a verified publisher contact email and
              business details in <code>src/data/siteConfig.js</code> before
              final AdSense re-submission.
            </span>
          )}
        </p>
      </section>

      <div className="pt-2 flex flex-wrap gap-3">
        <Link
          to="/recipes"
          className="px-4 py-2 rounded-lg bg-[#2E7D32] hover:bg-[#1B5E20] text-white text-sm font-semibold"
        >
          Browse Published Recipes
        </Link>
        <Link
          to="/editorial-policy"
          className="px-4 py-2 rounded-lg border border-[#E5E0D5] hover:border-[#2E7D32] text-[#1F2937] text-sm font-semibold"
        >
          Read Editorial Policy
        </Link>
        <Link
          to="/contact"
          className="px-4 py-2 rounded-lg border border-[#E5E0D5] hover:border-[#2E7D32] text-[#1F2937] text-sm font-semibold"
        >
          Contact Us
        </Link>
      </div>
    </PageShell>
  );
}
