import { northIndianRecipes } from "./recipesNorthIndian";
import { southAndBreakfastRecipes } from "./recipesSouthAndBreakfast";
import { snacksSweetsDrinksRecipes } from "./recipesSnacksSweetsDrinks";

export const allEditorialRecipes = [
  ...northIndianRecipes,
  ...southAndBreakfastRecipes,
  ...snacksSweetsDrinksRecipes,
];

export const publishedRecipes = allEditorialRecipes.filter(
  (r) => r.editorialStatus === "published"
);

export const draftRecipes = allEditorialRecipes.filter(
  (r) => r.editorialStatus === "draft"
);

export function getRecipeBySlug(slug) {
  return allEditorialRecipes.find((r) => r.slug === slug) || null;
}

export function getPublishedRecipeBySlug(slug) {
  return publishedRecipes.find((r) => r.slug === slug) || null;
}

export function getRecipesByCategorySlug(categorySlug, includeDrafts = false) {
  const pool = includeDrafts ? allEditorialRecipes : publishedRecipes;
  const toSlug = (s) =>
    String(s || "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  return pool.filter(
    (r) =>
      toSlug(r.category) === categorySlug ||
      (r.categories || []).some((c) => toSlug(c) === categorySlug)
  );
}

export function searchPublishedRecipes(query = "", category = "all") {
  const q = query.trim().toLowerCase();
  const toSlug = (s) =>
    String(s || "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

  return publishedRecipes.filter((recipe) => {
    const matchesCategory =
      !category ||
      category === "all" ||
      toSlug(recipe.category) === toSlug(category) ||
      (recipe.categories || []).some((c) => toSlug(c) === toSlug(category));

    if (!matchesCategory) return false;
    if (!q) return true;

    const haystack = [
      recipe.title,
      recipe.shortDescription,
      recipe.category,
      ...(recipe.categories || []),
      ...(recipe.ingredients || []).map((i) => i.item),
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(q);
  });
}

export function getRelatedRecipes(recipe, limit = 3) {
  if (!recipe) return [];
  const explicit = (recipe.relatedSlugs || [])
    .map((slug) => publishedRecipes.find((r) => r.slug === slug))
    .filter(Boolean);

  if (explicit.length >= limit) return explicit.slice(0, limit);

  const fallback = publishedRecipes.filter(
    (r) =>
      r.slug !== recipe.slug &&
      !explicit.some((e) => e.slug === r.slug) &&
      r.category === recipe.category
  );

  return [...explicit, ...fallback].slice(0, limit);
}
