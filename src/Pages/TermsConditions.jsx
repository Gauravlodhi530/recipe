import React from "react";
import PageShell from "../components/PageShell";
import { siteConfig } from "../data/siteConfig";

export default function TermsConditions() {
  return (
    <PageShell
      eyebrow="Legal"
      title="Terms and Conditions"
      subtitle="Simple terms governing the use of recipes, cooking guides and tools provided on Foodie."
      path="/terms"
    >
      <section>
        <h2 className="text-xl font-bold text-[#1F2937] mb-2" style={{ fontFamily: "var(--font-heading)" }}>
          1. Use of Content
        </h2>
        <p>
          All recipes, kitchen guides and structured content on{" "}
          <strong>{siteConfig.name}</strong> are provided for personal,
          non-commercial home cooking use. You are welcome to print recipes for
          your own kitchen, share direct links to our pages and save bookmarks.
          Please do not republish or scrape full articles without permission.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-[#1F2937] mb-2" style={{ fontFamily: "var(--font-heading)" }}>
          2. Personal Recipe Notebook
        </h2>
        <p>
          Any recipes you enter through the <em>Submit Recipe</em> form remain
          stored locally inside your own browser. Clearing your browser data
          will permanently remove those local entries.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-[#1F2937] mb-2" style={{ fontFamily: "var(--font-heading)" }}>
          3. Accuracy &amp; External Links
        </h2>
        <p>
          We aim to provide clear measurements and cooking cues, but kitchen
          appliances, ingredient freshness and stove heat vary across homes.
          Always apply safe food-handling judgement when cooking.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-[#1F2937] mb-2" style={{ fontFamily: "var(--font-heading)" }}>
          4. Changes to Terms
        </h2>
        <p>
          We may update these terms as Foodie grows with new features or
          editorial policies. Continued use of the website indicates acceptance
          of the current published version.
        </p>
      </section>
    </PageShell>
  );
}
