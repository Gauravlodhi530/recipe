import React, { useMemo } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Search, SlidersHorizontal, X } from "lucide-react";
import SEOHead from "../components/SEOHead";
import RecipeCard from "../components/RecipeCard";
import { categories } from "../data/categories";
import { publishedRecipes, searchPublishedRecipes } from "../data/recipes";

const ITEMS_PER_PAGE = 12;

const Recipes = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const selectedCategory = searchParams.get("category") || "all";
  const selectedDifficulty = searchParams.get("difficulty") || "all";
  const onlyQuick = searchParams.get("quick") === "1";
  const currentPage = Math.max(1, Number(searchParams.get("page") || 1));

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === "all" || value === "0") {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    if (key !== "page") next.delete("page");
    setSearchParams(next);
  };

  const clearAllFilters = () => setSearchParams({});

  const filteredRecipes = useMemo(() => {
    return searchPublishedRecipes(query, selectedCategory).filter((r) => {
      if (selectedDifficulty !== "all" && r.difficulty !== selectedDifficulty) {
        return false;
      }
      if (onlyQuick && !r.under30) {
        return false;
      }
      return true;
    });
  }, [query, selectedCategory, selectedDifficulty, onlyQuick]);

  const totalPages = Math.max(1, Math.ceil(filteredRecipes.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginated = filteredRecipes.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  );

  const hasActiveFilters =
    Boolean(query) ||
    selectedCategory !== "all" ||
    selectedDifficulty !== "all" ||
    onlyQuick;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <SEOHead
        title="All Vegetarian Recipes"
        description="Browse all published vegetarian Indian recipes by category, difficulty, or cooking time under 30 minutes."
        path="/recipes"
        noIndex={hasActiveFilters}
      />

      {/* Page Heading */}
      <header className="mb-8">
        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E65100]">
          Public Recipe Library
        </span>
        <h1
          className="text-3xl sm:text-4xl font-bold text-[#1F2937] mt-1"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          All Vegetarian Recipes
        </h1>
        <p className="text-[#4B5563] mt-2 max-w-2xl">
          Showing {filteredRecipes.length} of {publishedRecipes.length} published
          editorial recipes. Every recipe is publicly accessible without login
          or browser storage.
        </p>
      </header>

      {/* Search & Filters */}
      <section
        aria-label="Filter recipes"
        className="bg-white rounded-xl border border-[#E5E0D5] p-4 sm:p-5 mb-8"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 items-center">
          <div className="md:col-span-5 relative">
            <Search
              size={17}
              aria-hidden="true"
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B7280]"
            />
            <label htmlFor="recipes-search" className="sr-only">
              Search recipes
            </label>
            <input
              id="recipes-search"
              type="search"
              value={query}
              onChange={(e) => updateParam("q", e.target.value)}
              placeholder="Search by dish or ingredient..."
              className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-[#E5E0D5] text-sm text-[#1F2937] focus:border-[#2E7D32]"
            />
          </div>

          <div className="md:col-span-3">
            <label htmlFor="category-filter" className="sr-only">
              Filter by category
            </label>
            <select
              id="category-filter"
              value={selectedCategory}
              onChange={(e) => updateParam("category", e.target.value)}
              className="w-full px-3 py-2.5 rounded-lg border border-[#E5E0D5] text-sm text-[#1F2937] bg-white focus:border-[#2E7D32]"
            >
              <option value="all">All Categories</option>
              {categories.map((cat) => (
                <option key={cat.slug} value={cat.slug}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="difficulty-filter" className="sr-only">
              Filter by difficulty
            </label>
            <select
              id="difficulty-filter"
              value={selectedDifficulty}
              onChange={(e) => updateParam("difficulty", e.target.value)}
              className="w-full px-3 py-2.5 rounded-lg border border-[#E5E0D5] text-sm text-[#1F2937] bg-white focus:border-[#2E7D32]"
            >
              <option value="all">Any Difficulty</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>

          <div className="md:col-span-2 flex items-center justify-between md:justify-end gap-2">
            <label className="inline-flex items-center gap-2 text-sm text-[#374151] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={onlyQuick}
                onChange={(e) => updateParam("quick", e.target.checked ? "1" : "0")}
                className="w-4 h-4 accent-[#2E7D32] rounded"
              />
              <span>Under 30m</span>
            </label>
          </div>
        </div>

        {hasActiveFilters && (
          <div className="mt-3 pt-3 border-t border-[#F0ECE2] flex items-center justify-between text-xs text-[#6B7280]">
            <span className="inline-flex items-center gap-1.5">
              <SlidersHorizontal size={13} aria-hidden="true" />
              Active filters applied
            </span>
            <button
              type="button"
              onClick={clearAllFilters}
              className="inline-flex items-center gap-1 font-semibold text-[#E65100] hover:text-[#BF360C]"
            >
              <X size={13} aria-hidden="true" />
              Clear all filters
            </button>
          </div>
        )}
      </section>

      {/* Results Grid or Clean Empty State */}
      {paginated.length === 0 ? (
        <div className="bg-white rounded-xl border border-[#E5E0D5] p-12 text-center">
          <h2
            className="text-xl font-bold text-[#1F2937] mb-2"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            No recipes match your current filters
          </h2>
          <p className="text-sm text-[#4B5563] mb-5">
            Try clearing your search term or selecting a broader category to see
            all {publishedRecipes.length} published recipes.
          </p>
          <button
            type="button"
            onClick={clearAllFilters}
            className="px-5 py-2.5 rounded-lg bg-[#2E7D32] hover:bg-[#1B5E20] text-white text-sm font-semibold transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {paginated.map((recipe) => (
              <RecipeCard key={recipe.slug} recipe={recipe} />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <nav
              aria-label="Pagination"
              className="mt-10 flex items-center justify-center gap-2"
            >
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => updateParam("page", String(safePage - 1))}
                className="px-4 py-2 rounded-lg border border-[#E5E0D5] bg-white text-sm font-medium text-[#374151] disabled:opacity-40 hover:border-[#2E7D32]"
              >
                Previous
              </button>
              {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((page) => (
                <button
                  key={page}
                  type="button"
                  onClick={() => updateParam("page", String(page))}
                  aria-current={page === safePage ? "page" : undefined}
                  className={`w-10 h-10 rounded-lg text-sm font-semibold transition-colors ${
                    page === safePage
                      ? "bg-[#2E7D32] text-white"
                      : "bg-white border border-[#E5E0D5] text-[#374151] hover:border-[#2E7D32]"
                  }`}
                >
                  {page}
                </button>
              ))}
              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => updateParam("page", String(safePage + 1))}
                className="px-4 py-2 rounded-lg border border-[#E5E0D5] bg-white text-sm font-medium text-[#374151] disabled:opacity-40 hover:border-[#2E7D32]"
              >
                Next
              </button>
            </nav>
          )}
        </>
      )}

      {/* Helpful Cross-link */}
      <div className="mt-12 bg-[#EDF5EC] rounded-xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border border-[#D7E6D5]">
        <div>
          <h2
            className="text-lg font-bold text-[#1F2937]"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Want to save your own family recipe privately?
          </h2>
          <p className="text-sm text-[#4B5563] mt-0.5">
            Personal submissions stay safely inside your browser under Saved &amp;
            My Recipes—separate from our published collection.
          </p>
        </div>
        <Link
          to="/create-recipe"
          className="px-4 py-2.5 rounded-lg bg-[#2E7D32] hover:bg-[#1B5E20] text-white text-sm font-semibold shrink-0 transition-colors"
        >
          Add Personal Recipe
        </Link>
      </div>
    </div>
  );
};

export default Recipes;
