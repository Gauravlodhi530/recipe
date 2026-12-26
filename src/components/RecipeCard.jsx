import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { Clock, ChefHat, Bookmark, BookmarkCheck } from "lucide-react";
import { recipecontext } from "../Context/Recipescontext";
import { FALLBACK_IMAGE } from "../utils/recipeImages";

const difficultyStyles = {
  Easy: "bg-[#EDF5EC] text-[#1B5E20]",
  Medium: "bg-[#FFF4EC] text-[#C2410C]",
  Hard: "bg-[#FEF2F2] text-[#991B1B]",
};

const RecipeCard = ({ recipe, detailPath }) => {
  const ctx = useContext(recipecontext);
  const slug = recipe.slug || recipe.id;
  const targetUrl = detailPath || `/recipes/${slug}`;
  const bookmarked = ctx?.isBookmarked ? ctx.isBookmarked(slug) : false;

  const prep = recipe.prepTime ?? 15;
  const cook = recipe.cookTime ?? 20;
  const imgSrc = recipe.image || FALLBACK_IMAGE;

  return (
    <article className="group bg-white rounded-xl border border-[#E5E0D5] overflow-hidden flex flex-col transition-all duration-200 hover:shadow-md hover:border-[#2E7D32]/40">
      <div className="relative aspect-[4/3] overflow-hidden bg-[#EDF5EC]">
        <Link to={targetUrl} className="block w-full h-full">
          <img
            src={imgSrc}
            alt={recipe.imageAlt || recipe.title}
            loading="lazy"
            width="400"
            height="300"
            onError={(e) => {
              if (e.currentTarget.src !== FALLBACK_IMAGE) {
                e.currentTarget.src = FALLBACK_IMAGE;
              }
            }}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </Link>

        {/* Category Badge */}
        <span className="absolute top-3 left-3 bg-white/95 text-[#1B5E20] text-[11px] font-semibold px-2.5 py-1 rounded-full shadow-sm border border-[#E5E0D5]">
          {recipe.category}
        </span>

        {/* Bookmark button */}
        {ctx?.toggleBookmark && recipe.source !== "user" && (
          <button
            type="button"
            onClick={() => ctx.toggleBookmark(slug)}
            aria-label={
              bookmarked
                ? `Remove ${recipe.title} from saved recipes`
                : `Save ${recipe.title}`
            }
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/95 hover:bg-white text-[#1F2937] flex items-center justify-center shadow-sm border border-[#E5E0D5] transition-colors"
          >
            {bookmarked ? (
              <BookmarkCheck size={16} className="text-[#2E7D32]" />
            ) : (
              <Bookmark size={16} className="text-[#4B5563]" />
            )}
          </button>
        )}
      </div>

      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 mb-2">
          <span
            className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
              difficultyStyles[recipe.difficulty] || difficultyStyles.Easy
            }`}
          >
            {recipe.difficulty || "Easy"}
          </span>
          {recipe.editorialStatus === "draft" && (
            <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-[#FEF3C7] text-[#92400E]">
              Draft
            </span>
          )}
        </div>

        <h3
          className="text-lg font-bold text-[#1F2937] leading-snug mb-1.5 group-hover:text-[#2E7D32] transition-colors line-clamp-2"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          <Link to={targetUrl}>{recipe.title}</Link>
        </h3>

        <p className="text-sm text-[#4B5563] line-clamp-2 mb-4 flex-1">
          {recipe.shortDescription || recipe.des}
        </p>

        <div className="pt-3 border-t border-[#F0ECE2] flex items-center justify-between text-xs text-[#6B7280]">
          <span className="inline-flex items-center gap-1">
            <Clock size={13} aria-hidden="true" className="text-[#E65100]" />
            Prep {prep}m
          </span>
          <span className="inline-flex items-center gap-1">
            <ChefHat size={13} aria-hidden="true" className="text-[#2E7D32]" />
            Cook {cook}m
          </span>
          <Link
            to={targetUrl}
            className="font-semibold text-[#2E7D32] hover:text-[#1B5E20] transition-colors"
          >
            View →
          </Link>
        </div>
      </div>
    </article>
  );
};

export default RecipeCard;
