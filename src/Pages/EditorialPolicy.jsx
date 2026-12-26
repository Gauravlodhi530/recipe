import React from "react";
import PageShell from "../components/PageShell";

const EditorialPolicy = () => (
  <PageShell
    eyebrow="Publishing Standards"
    title="Editorial Policy"
    subtitle="How Foodie prepares, reviews, updates and separates published content from drafts and user submissions."
    path="/editorial-policy"
  >
    <section>
      <h2 className="text-xl font-bold text-[#1F2937] mb-2" style={{ fontFamily: "var(--font-heading)" }}>
        1. Originality &amp; Vegetarian Focus
      </h2>
      <p>
        Foodie publishes vegetarian recipes and practical cooking guides written
        in clear, simple Indian English. We do not copy recipes, descriptions or
        photographs from other food websites.
      </p>
    </section>

    <section>
      <h2 className="text-xl font-bold text-[#1F2937] mb-2" style={{ fontFamily: "var(--font-heading)" }}>
        2. Draft vs. Published Workflow
      </h2>
      <p>
        Every editorial recipe carries an explicit review status:
      </p>
      <ul className="list-disc pl-6 space-y-1.5 mt-2">
        <li>
          <strong>Published:</strong> Complete recipes with ingredients,
          equipment, instructions, visual cues, tips, variations and FAQs that
          are visible to visitors and eligible for search indexing.
        </li>
        <li>
          <strong>Draft:</strong> Recipes held back from public feeds, XML
          sitemaps and advertising until manually reviewed by the site owner.
        </li>
        <li>
          <strong>Personal User Submissions:</strong> Saved strictly in local
          browser storage under <em>Saved &amp; My Recipes</em> and never mixed
          into the public catalog automatically.
        </li>
      </ul>
    </section>

    <section>
      <h2 className="text-xl font-bold text-[#1F2937] mb-2" style={{ fontFamily: "var(--font-heading)" }}>
        3. Honest Claims &amp; Nutrition
      </h2>
      <p>
        We do not publish fabricated star ratings, review counts, popularity
        metrics or unverified nutritional calculations. Nutritional values are
        included only when reliably calculated from verified ingredient data.
      </p>
    </section>

    <section>
      <h2 className="text-xl font-bold text-[#1F2937] mb-2" style={{ fontFamily: "var(--font-heading)" }}>
        4. Advertising Separation
      </h2>
      <p>
        Advertising slots are governed by a centralised eligibility gate that
        defaults to disabled. Ads are never permitted on forms, search pages,
        empty categories, draft pages, user submissions, legal pages or 404
        screens.
      </p>
    </section>
  </PageShell>
);

export default EditorialPolicy;
