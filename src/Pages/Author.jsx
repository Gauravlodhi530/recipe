import React from "react";
import { Link } from "react-router-dom";
import PageShell from "../components/PageShell";
import { siteConfig } from "../data/siteConfig";
import { publishedRecipes } from "../data/recipes";
import { cookingGuides } from "../data/guides";

const Author = () => (
  <PageShell
    eyebrow="Publisher Profile"
    title={siteConfig.owner.authorName}
    subtitle="Editorial contributor profile for Foodie vegetarian recipes and kitchen guides."
    path="/author"
  >
    <p>
      All public recipes and kitchen guides on <strong>{siteConfig.name}</strong>{" "}
      are currently published under the <strong>{siteConfig.owner.authorName}</strong>{" "}
      desk. We do not invent fake chef credentials, culinary degrees or personal
      testing claims.
    </p>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-2">
      <div className="bg-[#EDF5EC] rounded-xl p-4 border border-[#D7E6D5]">
        <div className="text-2xl font-bold text-[#1B5E20]">{publishedRecipes.length}</div>
        <div className="text-sm text-[#374151]">Published Vegetarian Recipes</div>
      </div>
      <div className="bg-[#FFF4EC] rounded-xl p-4 border border-[#F2DEC9]">
        <div className="text-2xl font-bold text-[#C2410C]">{cookingGuides.length}</div>
        <div className="text-sm text-[#374151]">Published Kitchen Guides</div>
      </div>
    </div>
    <p className="text-sm text-[#6B7280]">
      Owner Action Required: Update this profile with your genuine name, brief
      cooking background and optional portrait once ready to publish under an
      individual byline.
    </p>
    <div className="pt-2 flex gap-3">
      <Link to="/recipes" className="text-sm font-semibold text-[#2E7D32] hover:underline">
        View all published recipes →
      </Link>
      <Link to="/guides" className="text-sm font-semibold text-[#2E7D32] hover:underline">
        View all cooking guides →
      </Link>
    </div>
  </PageShell>
);

export default Author;
