import React from "react";
import { Link } from "react-router-dom";
import PageShell from "../components/PageShell";
import { publishedRecipes } from "../data/recipes";
import { cookingGuides } from "../data/guides";
import { categories } from "../data/categories";

const HtmlSitemap = () => (
  <PageShell
    eyebrow="Directory"
    title="HTML Sitemap"
    subtitle="A complete human-readable index of all published pages, recipes, categories and cooking guides on Foodie."
    path="/sitemap"
  >
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <section>
        <h2 className="text-xl font-bold text-[#1F2937] mb-3" style={{ fontFamily: "var(--font-heading)" }}>
          Main &amp; Policy Pages
        </h2>
        <ul className="space-y-1.5 text-sm text-[#2E7D32]">
          <li><Link to="/" className="hover:underline">Home</Link></li>
          <li><Link to="/recipes" className="hover:underline">All Published Recipes</Link></li>
          <li><Link to="/categories" className="hover:underline">Recipe Categories</Link></li>
          <li><Link to="/guides" className="hover:underline">Cooking Guides</Link></li>
          <li><Link to="/about" className="hover:underline">About Us</Link></li>
          <li><Link to="/author" className="hover:underline">Author / Editorial Team</Link></li>
          <li><Link to="/editorial-policy" className="hover:underline">Editorial Policy</Link></li>
          <li><Link to="/contact" className="hover:underline">Contact Us</Link></li>
          <li><Link to="/privacy-policy" className="hover:underline">Privacy Policy</Link></li>
          <li><Link to="/terms" className="hover:underline">Terms &amp; Conditions</Link></li>
          <li><Link to="/disclaimer" className="hover:underline">Disclaimer</Link></li>
          <li><Link to="/cookie-policy" className="hover:underline">Cookie Policy</Link></li>
          <li><Link to="/accessibility" className="hover:underline">Accessibility Statement</Link></li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-bold text-[#1F2937] mb-3" style={{ fontFamily: "var(--font-heading)" }}>
          Categories ({categories.length})
        </h2>
        <ul className="space-y-1.5 text-sm text-[#2E7D32]">
          {categories.map((cat) => (
            <li key={cat.slug}>
              <Link to={`/categories/${cat.slug}`} className="hover:underline">
                {cat.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>

    <section className="pt-4 border-t border-[#E5E0D5]">
      <h2 className="text-xl font-bold text-[#1F2937] mb-3" style={{ fontFamily: "var(--font-heading)" }}>
        Published Recipes ({publishedRecipes.length})
      </h2>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-1.5 text-sm text-[#2E7D32]">
        {publishedRecipes.map((r) => (
          <li key={r.slug}>
            <Link to={`/recipes/${r.slug}`} className="hover:underline">
              {r.title}
            </Link>
          </li>
        ))}
      </ul>
    </section>

    <section className="pt-4 border-t border-[#E5E0D5]">
      <h2 className="text-xl font-bold text-[#1F2937] mb-3" style={{ fontFamily: "var(--font-heading)" }}>
        Cooking Guides ({cookingGuides.length})
      </h2>
      <ul className="space-y-1.5 text-sm text-[#2E7D32]">
        {cookingGuides.map((g) => (
          <li key={g.slug}>
            <Link to={`/guides/${g.slug}`} className="hover:underline">
              {g.title}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  </PageShell>
);

export default HtmlSitemap;
