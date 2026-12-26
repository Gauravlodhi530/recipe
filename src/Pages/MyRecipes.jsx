import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { Trash2, Plus, Bookmark } from "lucide-react";
import { toast } from "react-toastify";
import { recipecontext } from "../Context/Recipescontext";
import RecipeCard from "../components/RecipeCard";
import SEOHead from "../components/SEOHead";

const MyRecipes = () => {
  const { publishedRecipes, bookmarks, userRecipes, deleteUserRecipe } =
    useContext(recipecontext);

  const savedEditorial = publishedRecipes.filter((r) =>
    bookmarks.includes(r.slug)
  );

  const handleDelete = (id, title) => {
    deleteUserRecipe(id);
    toast.success(`Removed "${title}" from your personal recipes.`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <SEOHead
        title="Saved & Personal Recipes"
        description="View your bookmarked recipes and private personal drafts stored in your browser."
        path="/my-recipes"
        noIndex={true}
      />

      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E65100]">
            Personal Space
          </span>
          <h1
            className="text-3xl sm:text-4xl font-bold text-[#1F2937] mt-1"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Saved &amp; My Recipes
          </h1>
          <p className="text-sm text-[#4B5563] mt-1.5">
            Bookmarks and personal drafts live privately in your browser and are
            kept completely separate from published editorial recipes.
          </p>
        </div>
        <Link
          to="/create-recipe"
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#2E7D32] hover:bg-[#1B5E20] text-white text-sm font-semibold shrink-0"
        >
          <Plus size={16} aria-hidden="true" />
          Add Personal Recipe
        </Link>
      </header>

      {/* Bookmarked Editorial Recipes */}
      <section className="mb-14">
        <h2
          className="text-2xl font-bold text-[#1F2937] mb-5 inline-flex items-center gap-2"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          <Bookmark size={20} className="text-[#2E7D32]" aria-hidden="true" />
          Bookmarked Recipes ({savedEditorial.length})
        </h2>
        {savedEditorial.length === 0 ? (
          <div className="bg-white rounded-xl border border-[#E5E0D5] p-8 text-center">
            <p className="text-sm text-[#4B5563] mb-4">
              You have not bookmarked any recipes yet. Tap the bookmark icon on
              any recipe card to save it here for quick cooking access.
            </p>
            <Link
              to="/recipes"
              className="inline-block px-4 py-2 rounded-lg bg-[#EDF5EC] text-[#1B5E20] font-semibold text-sm hover:bg-[#D7E6D5]"
            >
              Browse Recipes
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {savedEditorial.map((recipe) => (
              <RecipeCard key={recipe.slug} recipe={recipe} />
            ))}
          </div>
        )}
      </section>

      {/* User-Created Personal Drafts */}
      <section>
        <h2
          className="text-2xl font-bold text-[#1F2937] mb-5"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          My Personal Drafts ({userRecipes.length})
        </h2>
        {userRecipes.length === 0 ? (
          <div className="bg-white rounded-xl border border-[#E5E0D5] p-8 text-center">
            <p className="text-sm text-[#4B5563] mb-4">
              No personal recipes added yet. Save your family dishes safely in
              your browser notebook.
            </p>
            <Link
              to="/create-recipe"
              className="inline-block px-4 py-2 rounded-lg bg-[#2E7D32] text-white font-semibold text-sm hover:bg-[#1B5E20]"
            >
              Create Personal Recipe
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {userRecipes.map((item) => (
              <div key={item.id} className="relative">
                <RecipeCard recipe={item} detailPath={`/recipe/detail/${item.id}`} />
                <button
                  type="button"
                  onClick={() => handleDelete(item.id, item.title)}
                  aria-label={`Delete ${item.title}`}
                  className="mt-2 w-full inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[#B91C1C] bg-[#FEF2F2] hover:bg-[#FEE2E2] border border-[#FECACA] py-1.5 rounded-lg transition-colors"
                >
                  <Trash2 size={13} aria-hidden="true" />
                  Delete Draft
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default MyRecipes;
