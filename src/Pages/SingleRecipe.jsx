import React, { useContext, useMemo, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import {
  Clock,
  ChefHat,
  Users,
  Printer,
  ArrowDown,
  Bookmark,
  BookmarkCheck,
  AlertCircle,
  CheckCircle2,
  Lightbulb,
  ChevronRight,
  Minus,
  Plus,
  Utensils,
} from "lucide-react";
import { recipecontext } from "../Context/Recipescontext";
import { getRecipeBySlug, getRelatedRecipes } from "../data/recipes";
import { getCategorySlug } from "../data/categories";
import { siteConfig } from "../data/siteConfig";
import { FALLBACK_IMAGE } from "../utils/recipeImages";
import SEOHead from "../components/SEOHead";
import AdSlot from "../components/AdSlot";
import RecipeCard from "../components/RecipeCard";
import NotFound from "./NotFound";

function formatScaledAmount(amount, factor) {
  if (typeof amount !== "number" || Number.isNaN(amount)) return amount;
  const scaled = amount * factor;
  if (scaled >= 10) return Math.round(scaled * 10) / 10;
  return Number(scaled.toFixed(2)).toString();
}

const SingleRecipe = () => {
  const { slug, id } = useParams();
  const location = useLocation();
  const ctx = useContext(recipecontext);
  const lookupKey = slug || id;

  const editorialRecipe = useMemo(() => getRecipeBySlug(lookupKey), [lookupKey]);
  const userRecipe = useMemo(
    () =>
      !editorialRecipe && ctx?.userRecipes
        ? ctx.userRecipes.find((r) => String(r.id) === String(lookupKey))
        : null,
    [editorialRecipe, ctx?.userRecipes, lookupKey]
  );

  const recipe = editorialRecipe || userRecipe;
  const [servings, setServings] = useState(recipe?.servings || 4);

  if (!recipe) {
    return <NotFound />;
  }

  const isEditorial = recipe.source === "editorial";
  const isDraft = recipe.editorialStatus !== "published";
  const baseServings = recipe.servings || 4;
  const scaleFactor = servings / baseServings;
  const bookmarked = isEditorial && ctx?.isBookmarked(recipe.slug);
  const related = isEditorial ? getRelatedRecipes(recipe, 3) : [];
  const catSlug = getCategorySlug(recipe.category);

  const jsonLd =
    isEditorial && !isDraft
      ? [
          {
            "@context": "https://schema.org",
            "@type": "Recipe",
            name: recipe.title,
            description: recipe.shortDescription,
            image: recipe.image?.startsWith("http") ? [recipe.image] : undefined,
            author: {
              "@type": "Organization",
              name: recipe.author || siteConfig.owner.authorName,
            },
            datePublished: recipe.publishedDate,
            dateModified: recipe.updatedDate,
            prepTime: `PT${recipe.prepTime}M`,
            cookTime: `PT${recipe.cookTime}M`,
            totalTime: `PT${recipe.totalTime}M`,
            recipeYield: `${recipe.servings} servings`,
            recipeCategory: recipe.category,
            recipeCuisine: "Indian",
            suitableForDiet: "https://schema.org/VegetarianDiet",
            recipeIngredient: recipe.ingredients.map((i) =>
              `${i.amount} ${i.unit} ${i.item}`.trim()
            ),
            recipeInstructions: recipe.instructions.map((s) => ({
              "@type": "HowToStep",
              position: s.step,
              text: s.text,
            })),
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${siteConfig.url}/` },
              { "@type": "ListItem", position: 2, name: "Recipes", item: `${siteConfig.url}/recipes` },
              {
                "@type": "ListItem",
                position: 3,
                name: recipe.category,
                item: `${siteConfig.url}/categories/${catSlug}`,
              },
              {
                "@type": "ListItem",
                position: 4,
                name: recipe.title,
                item: `${siteConfig.url}/recipes/${recipe.slug}`,
              },
            ],
          },
        ]
      : null;

  const ingredientsList = isEditorial
    ? recipe.ingredients
    : String(recipe.ing || "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
        .map((item) => ({ item, amount: "", unit: "", notes: "" }));

  const instructionsList = isEditorial
    ? recipe.instructions
    : String(recipe.ins || "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
        .map((text, idx) => ({ step: idx + 1, text, indicator: "" }));

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <SEOHead
        title={recipe.title}
        description={recipe.shortDescription || recipe.des}
        path={isEditorial ? `/recipes/${recipe.slug}` : location.pathname}
        image={recipe.image}
        type="article"
        noIndex={isDraft || !isEditorial}
        jsonLd={jsonLd}
      />

      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="text-xs text-[#6B7280] mb-5 no-print">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li><Link to="/" className="hover:text-[#2E7D32]">Home</Link></li>
          <li><ChevronRight size={12} aria-hidden="true" /></li>
          <li><Link to="/recipes" className="hover:text-[#2E7D32]">Recipes</Link></li>
          <li><ChevronRight size={12} aria-hidden="true" /></li>
          <li>
            <Link to={`/categories/${catSlug}`} className="hover:text-[#2E7D32]">
              {recipe.category}
            </Link>
          </li>
          <li><ChevronRight size={12} aria-hidden="true" /></li>
          <li className="text-[#1F2937] font-medium" aria-current="page">{recipe.title}</li>
        </ol>
      </nav>

      {/* Draft Banner (never indexed, never shows ads) */}
      {(isDraft || !isEditorial) && (
        <div className="mb-6 bg-[#FEF3C7] border border-[#F59E0B]/40 text-[#92400E] rounded-xl p-4 flex items-start gap-3 text-sm no-print">
          <AlertCircle size={18} className="shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <strong className="font-semibold">
              {isEditorial ? "Editorial Draft — Not Published" : "Personal Saved Recipe"}
            </strong>
            <p className="mt-0.5">
              {isEditorial
                ? "This recipe is awaiting manual editorial review. It is excluded from search indexing and public listings, and displays no advertisements."
                : "This recipe exists only in your local browser storage and is excluded from public indexing and advertising."}
            </p>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="mb-6">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <Link
            to={`/categories/${catSlug}`}
            className="text-xs font-semibold uppercase tracking-wider bg-[#EDF5EC] text-[#1B5E20] px-2.5 py-1 rounded-full hover:bg-[#D7E6D5]"
          >
            {recipe.category}
          </Link>
          <span className="text-xs font-medium bg-[#FFF4EC] text-[#C2410C] px-2.5 py-1 rounded-full">
            {recipe.difficulty || "Medium"}
          </span>
        </div>

        <h1
          className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1F2937] mb-3"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          {recipe.title}
        </h1>

        <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed mb-4">
          {recipe.shortDescription || recipe.des}
        </p>

        {/* Publisher & Dates */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-[#6B7280] mb-5">
          <span>
            By{" "}
            <Link to="/author" className="font-semibold text-[#1F2937] hover:text-[#2E7D32]">
              {recipe.author || recipe.chef || siteConfig.owner.authorName}
            </Link>
          </span>
          {recipe.publishedDate && (
            <span>Published: <time dateTime={recipe.publishedDate}>{recipe.publishedDate}</time></span>
          )}
          {recipe.updatedDate && (
            <span>Updated: <time dateTime={recipe.updatedDate}>{recipe.updatedDate}</time></span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2.5 no-print">
          <a
            href="#recipe-card"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#2E7D32] hover:bg-[#1B5E20] text-white text-sm font-semibold transition-colors"
          >
            <ArrowDown size={15} aria-hidden="true" />
            Jump to Recipe
          </a>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white border border-[#E5E0D5] hover:border-[#2E7D32] text-[#1F2937] text-sm font-semibold transition-colors"
          >
            <Printer size={15} aria-hidden="true" />
            Print Recipe
          </button>
          {isEditorial && ctx?.toggleBookmark && (
            <button
              type="button"
              onClick={() => ctx.toggleBookmark(recipe.slug)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white border border-[#E5E0D5] hover:border-[#2E7D32] text-[#1F2937] text-sm font-semibold transition-colors"
            >
              {bookmarked ? (
                <>
                  <BookmarkCheck size={15} className="text-[#2E7D32]" />
                  Saved
                </>
              ) : (
                <>
                  <Bookmark size={15} className="text-[#4B5563]" />
                  Save Recipe
                </>
              )}
            </button>
          )}
        </div>
      </header>

      {/* Main Image */}
      <figure className="mb-8">
        <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-[#EDF5EC] border border-[#E5E0D5]">
          <img
            src={recipe.image || FALLBACK_IMAGE}
            alt={recipe.imageAlt || recipe.title}
            width="960"
            height="600"
            onError={(e) => {
              e.currentTarget.src = FALLBACK_IMAGE;
            }}
            className="w-full h-full object-cover"
          />
        </div>
        {recipe.imageNeedsPhoto && (
          <figcaption className="text-xs text-[#6B7280] mt-2">
            Editorial note: Original dish photograph is queued for upload before
            final photography sign-off.
          </figcaption>
        )}
      </figure>

      {/* Intro */}
      {recipe.intro && (
        <section className="mb-8 text-[#374151] leading-relaxed space-y-4">
          <p>{recipe.intro}</p>
        </section>
      )}

      {/* Time & Serving Summary */}
      <section
        id="recipe-card"
        className="bg-white rounded-2xl border-2 border-[#2E7D32]/25 p-5 sm:p-8 shadow-sm mb-10"
      >
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-6 border-b border-[#E5E0D5] text-center">
          <div>
            <Clock size={18} className="mx-auto text-[#E65100] mb-1" aria-hidden="true" />
            <div className="text-xs uppercase tracking-wider text-[#6B7280]">Prep Time</div>
            <div className="font-bold text-[#1F2937]">{recipe.prepTime || 15} mins</div>
          </div>
          <div>
            <ChefHat size={18} className="mx-auto text-[#2E7D32] mb-1" aria-hidden="true" />
            <div className="text-xs uppercase tracking-wider text-[#6B7280]">Cook Time</div>
            <div className="font-bold text-[#1F2937]">{recipe.cookTime || 20} mins</div>
          </div>
          <div>
            <Clock size={18} className="mx-auto text-[#1B5E20] mb-1" aria-hidden="true" />
            <div className="text-xs uppercase tracking-wider text-[#6B7280]">Total Time</div>
            <div className="font-bold text-[#1F2937]">
              {recipe.totalTime || (Number(recipe.prepTime || 15) + Number(recipe.cookTime || 20))} mins
            </div>
          </div>
          <div>
            <Users size={18} className="mx-auto text-[#2E7D32] mb-1" aria-hidden="true" />
            <div className="text-xs uppercase tracking-wider text-[#6B7280]">Servings</div>
            <div className="inline-flex items-center gap-2 mt-0.5">
              <button
                type="button"
                aria-label="Decrease servings"
                onClick={() => setServings((s) => Math.max(1, s - 1))}
                className="w-6 h-6 rounded border border-[#E5E0D5] flex items-center justify-center hover:bg-[#EDF5EC] no-print"
              >
                <Minus size={12} />
              </button>
              <span className="font-bold text-[#1F2937] min-w-[2ch]">{servings}</span>
              <button
                type="button"
                aria-label="Increase servings"
                onClick={() => setServings((s) => Math.min(20, s + 1))}
                className="w-6 h-6 rounded border border-[#E5E0D5] flex items-center justify-center hover:bg-[#EDF5EC] no-print"
              >
                <Plus size={12} />
              </button>
            </div>
          </div>
        </div>

        {/* Ingredients */}
        <div className="pt-6 pb-6 border-b border-[#E5E0D5]">
          <h2
            className="text-2xl font-bold text-[#1F2937] mb-4"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Ingredients
          </h2>
          <ul className="space-y-2.5">
            {ingredientsList.map((ing, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-[#1F2937]">
                <input
                  type="checkbox"
                  id={`ing-${idx}`}
                  className="mt-1 w-4 h-4 accent-[#2E7D32] rounded shrink-0 no-print"
                />
                <label htmlFor={`ing-${idx}`} className="leading-snug cursor-pointer">
                  {ing.amount !== "" && ing.amount !== undefined && (
                    <strong className="font-semibold text-[#1B5E20]">
                      {formatScaledAmount(ing.amount, scaleFactor)} {ing.unit}{" "}
                    </strong>
                  )}
                  <span>{ing.item}</span>
                  {ing.notes && (
                    <span className="text-[#6B7280] text-sm"> — {ing.notes}</span>
                  )}
                </label>
              </li>
            ))}
          </ul>
        </div>

        {/* Equipment */}
        {isEditorial && recipe.equipment?.length > 0 && (
          <div className="pt-6 pb-6 border-b border-[#E5E0D5]">
            <h2
              className="text-xl font-bold text-[#1F2937] mb-3 inline-flex items-center gap-2"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              <Utensils size={18} className="text-[#E65100]" aria-hidden="true" />
              Helpful Kitchen Equipment
            </h2>
            <ul className="list-disc pl-5 space-y-1 text-sm text-[#374151]">
              {recipe.equipment.map((eq, idx) => (
                <li key={idx}>{eq}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Instructions */}
        <div className="pt-6">
          <h2
            className="text-2xl font-bold text-[#1F2937] mb-5"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Step-by-Step Instructions
          </h2>
          <ol className="space-y-5">
            {instructionsList.map((item) => (
              <li key={item.step} className="flex gap-4">
                <span className="w-8 h-8 rounded-full bg-[#2E7D32] text-white font-bold text-sm flex items-center justify-center shrink-0 mt-0.5">
                  {item.step}
                </span>
                <div className="flex-1">
                  <p className="text-[#1F2937] leading-relaxed">{item.text}</p>
                  {item.indicator && (
                    <p className="mt-1.5 text-sm text-[#1B5E20] bg-[#EDF5EC] px-3 py-1.5 rounded-lg inline-block">
                      <strong>Visual cue:</strong> {item.indicator}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Policy-safe AdSlot: renders NOTHING unless published, editorial, complete AND enabled */}
      <AdSlot
        slotId=""
        pathname={location.pathname}
        pageType="recipe-detail"
        content={recipe}
      />

      {/* Helpful Guidance Sections (Editorial Recipes) */}
      {isEditorial && (
        <div className="space-y-8 mb-12">
          {recipe.tips?.length > 0 && (
            <section className="bg-[#EDF5EC] border border-[#D7E6D5] rounded-xl p-6">
              <h2
                className="text-xl font-bold text-[#1F2937] mb-3 inline-flex items-center gap-2"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                <Lightbulb size={18} className="text-[#2E7D32]" aria-hidden="true" />
                Practical Cooking Tips
              </h2>
              <ul className="space-y-2 text-sm text-[#1F2937]">
                {recipe.tips.map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 size={15} className="text-[#2E7D32] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {recipe.commonMistakes?.length > 0 && (
            <section className="bg-white border border-[#E5E0D5] rounded-xl p-6">
              <h2
                className="text-xl font-bold text-[#1F2937] mb-4"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Common Mistakes &amp; Solutions
              </h2>
              <div className="space-y-3">
                {recipe.commonMistakes.map((m, idx) => (
                  <div key={idx} className="border-l-4 border-[#E65100] pl-4 py-1">
                    <div className="font-semibold text-sm text-[#1F2937]">{m.mistake}</div>
                    <p className="text-sm text-[#4B5563] mt-0.5">{m.solution}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {recipe.substitutions?.length > 0 && (
              <section className="bg-white border border-[#E5E0D5] rounded-xl p-6">
                <h2
                  className="text-lg font-bold text-[#1F2937] mb-3"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Ingredient Substitutions
                </h2>
                <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#374151]">
                  {recipe.substitutions.map((s, idx) => <li key={idx}>{s}</li>)}
                </ul>
              </section>
            )}

            {recipe.variations?.length > 0 && (
              <section className="bg-white border border-[#E5E0D5] rounded-xl p-6">
                <h2
                  className="text-lg font-bold text-[#1F2937] mb-3"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Recipe Variations
                </h2>
                <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#374151]">
                  {recipe.variations.map((v, idx) => <li key={idx}>{v}</li>)}
                </ul>
              </section>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {recipe.servingSuggestions?.length > 0 && (
              <section className="bg-white border border-[#E5E0D5] rounded-xl p-6">
                <h2
                  className="text-lg font-bold text-[#1F2937] mb-3"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Serving Suggestions
                </h2>
                <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#374151]">
                  {recipe.servingSuggestions.map((s, idx) => <li key={idx}>{s}</li>)}
                </ul>
              </section>
            )}

            {recipe.storageAndReheating && (
              <section className="bg-white border border-[#E5E0D5] rounded-xl p-6">
                <h2
                  className="text-lg font-bold text-[#1F2937] mb-3"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Storage &amp; Reheating
                </h2>
                <p className="text-sm text-[#374151] leading-relaxed">
                  {recipe.storageAndReheating}
                </p>
              </section>
            )}
          </div>

          {recipe.faqs?.length > 0 && (
            <section className="bg-white border border-[#E5E0D5] rounded-xl p-6">
              <h2
                className="text-xl font-bold text-[#1F2937] mb-4"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Frequently Asked Questions
              </h2>
              <div className="space-y-4">
                {recipe.faqs.map((faq, idx) => (
                  <div key={idx} className="pb-4 border-b border-[#F0ECE2] last:border-b-0 last:pb-0">
                    <h3
                      className="font-semibold text-[#1F2937] text-sm sm:text-base mb-1"
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      {faq.q}
                    </h3>
                    <p className="text-sm text-[#4B5563] leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      )}

      {/* Related Recipes */}
      {related.length > 0 && (
        <section className="pt-6 border-t border-[#E5E0D5] no-print">
          <h2
            className="text-2xl font-bold text-[#1F2937] mb-6"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Related Recipes
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {related.map((item) => (
              <RecipeCard key={item.slug} recipe={item} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
};

export default SingleRecipe;
