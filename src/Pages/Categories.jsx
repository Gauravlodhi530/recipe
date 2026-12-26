import React from "react";
import { Link, useParams } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { categories, getCategoryBySlug } from "../data/categories";
import { getRecipesByCategorySlug } from "../data/recipes";
import RecipeCard from "../components/RecipeCard";
import SEOHead from "../components/SEOHead";
import NotFound from "./NotFound";

const Categories = () => {
  const { slug } = useParams();

  // Single category view
  if (slug) {
    const category = getCategoryBySlug(slug);
    if (!category) return <NotFound />;

    const recipes = getRecipesByCategorySlug(slug, false);

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <SEOHead
          title={`${category.name} Vegetarian Recipes`}
          description={category.shortDesc}
          path={`/categories/${category.slug}`}
          noIndex={recipes.length === 0}
        />

        <nav aria-label="Breadcrumb" className="text-xs text-[#6B7280] mb-5">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li><Link to="/" className="hover:text-[#2E7D32]">Home</Link></li>
            <li><ChevronRight size={12} aria-hidden="true" /></li>
            <li><Link to="/categories" className="hover:text-[#2E7D32]">Categories</Link></li>
            <li><ChevronRight size={12} aria-hidden="true" /></li>
            <li className="text-[#1F2937] font-medium" aria-current="page">{category.name}</li>
          </ol>
        </nav>

        <header className="mb-8">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E65100]">
            Category
          </span>
          <h1
            className="text-3xl sm:text-4xl font-bold text-[#1F2937] mt-1"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {category.name} Recipes
          </h1>
          <p className="text-[#4B5563] mt-2 max-w-2xl">{category.shortDesc}</p>
        </header>

        {recipes.length === 0 ? (
          <div className="bg-white rounded-xl border border-[#E5E0D5] p-10 text-center">
            <h2
              className="text-xl font-bold text-[#1F2937] mb-2"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Published recipes coming soon
            </h2>
            <p className="text-sm text-[#4B5563] mb-5">
              We have drafts in review for {category.name}. Meanwhile, browse
              our complete collection of published vegetarian recipes.
            </p>
            <Link
              to="/recipes"
              className="inline-block px-5 py-2.5 rounded-lg bg-[#2E7D32] hover:bg-[#1B5E20] text-white text-sm font-semibold"
            >
              Browse All Published Recipes
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {recipes.map((recipe) => (
              <RecipeCard key={recipe.slug} recipe={recipe} />
            ))}
          </div>
        )}
      </div>
    );
  }

  // All categories index
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <SEOHead
        title="Recipe Categories"
        description="Browse vegetarian Indian recipes by category: breakfast, lunch, dinner, snacks, street food, desserts, South Indian, North Indian and quick recipes."
        path="/categories"
      />

      <header className="mb-8">
        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E65100]">
          Explore Collection
        </span>
        <h1
          className="text-3xl sm:text-4xl font-bold text-[#1F2937] mt-1"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          Recipe Categories
        </h1>
        <p className="text-[#4B5563] mt-2 max-w-2xl">
          Jump straight to the type of vegetarian meal you want to cook today.
        </p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat) => {
          const count = getRecipesByCategorySlug(cat.slug, false).length;
          return (
            <Link
              key={cat.slug}
              to={`/categories/${cat.slug}`}
              className="group bg-white rounded-xl border border-[#E5E0D5] hover:border-[#2E7D32] p-6 transition-all hover:shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: cat.color }}
                  />
                  <span className="text-xs font-semibold text-[#6B7280] bg-[#FAF8F3] px-2.5 py-0.5 rounded-full border border-[#E5E0D5]">
                    {count} {count === 1 ? "recipe" : "recipes"}
                  </span>
                </div>
                <h2
                  className="text-xl font-bold text-[#1F2937] group-hover:text-[#2E7D32] transition-colors mb-1.5"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {cat.name}
                </h2>
                <p className="text-sm text-[#4B5563] leading-relaxed">
                  {cat.shortDesc}
                </p>
              </div>
              <span className="mt-4 text-sm font-semibold text-[#2E7D32]">
                Explore {cat.name} →
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default Categories;
