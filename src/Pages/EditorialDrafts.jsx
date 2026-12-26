import React from "react";
import { AlertCircle } from "lucide-react";
import { draftRecipes, publishedRecipes } from "../data/recipes";
import RecipeCard from "../components/RecipeCard";
import SEOHead from "../components/SEOHead";

const EditorialDrafts = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <SEOHead
        title="Editorial Draft Review Queue"
        description="Internal editorial drafts awaiting manual kitchen review before publication."
        path="/editorial-drafts"
        noIndex={true}
      />

      <header className="mb-8">
        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#92400E]">
          Editorial Workflow (Ad-Free / NoIndex)
        </span>
        <h1
          className="text-3xl sm:text-4xl font-bold text-[#1F2937] mt-1"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          Draft Recipes Awaiting Review ({draftRecipes.length})
        </h1>
        <p className="text-sm text-[#4B5563] mt-2 max-w-3xl">
          Current catalog totals: <strong>{publishedRecipes.length} published</strong>{" "}
          recipes visible to visitors and search engines, and{" "}
          <strong>{draftRecipes.length} draft</strong> recipes held back from
          public feeds, sitemaps and advertisements until manually reviewed.
        </p>
      </header>

      <div className="mb-8 bg-[#FEF3C7] border border-[#F59E0B]/40 text-[#92400E] rounded-xl p-4 flex items-start gap-3 text-sm">
        <AlertCircle size={18} className="shrink-0 mt-0.5" aria-hidden="true" />
        <p>
          To publish a draft after checking measurements and adding an original
          photograph, change <code>editorialStatus: "draft"</code> to{" "}
          <code>"published"</code> in its data module and re-run the build.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {draftRecipes.map((recipe) => (
          <RecipeCard key={recipe.slug} recipe={recipe} />
        ))}
      </div>
    </div>
  );
};

export default EditorialDrafts;
