import { FALLBACK_IMAGE } from "../utils/recipeImages";
import { siteConfig } from "./siteConfig";

/**
 * Normalises a recipe object so every published and draft recipe
 * follows a strict, complete structure for UI rendering and JSON-LD.
 */
export function buildRecipe(recipe) {
  const prep = Number(recipe.prepTime) || 15;
  const cook = Number(recipe.cookTime) || 20;
  return {
    id: recipe.slug,
    slug: recipe.slug,
    title: recipe.title,
    category: recipe.category,
    categories: recipe.categories || [recipe.category],
    difficulty: recipe.difficulty || "Medium",
    prepTime: prep,
    cookTime: cook,
    totalTime: recipe.totalTime || prep + cook,
    servings: recipe.servings || 4,
    image: recipe.image || FALLBACK_IMAGE,
    imageAlt: recipe.imageAlt || `${recipe.title} served fresh in a home kitchen`,
    imageNeedsPhoto: Boolean(recipe.imageNeedsPhoto || !recipe.image),
    shortDescription: recipe.shortDescription,
    intro: recipe.intro,
    ingredients: recipe.ingredients || [],
    equipment: recipe.equipment || [],
    instructions: recipe.instructions || [],
    tips: recipe.tips || [],
    commonMistakes: recipe.commonMistakes || [],
    substitutions: recipe.substitutions || [],
    variations: recipe.variations || [],
    servingSuggestions: recipe.servingSuggestions || [],
    storageAndReheating: recipe.storageAndReheating || "",
    faqs: recipe.faqs || [],
    relatedSlugs: recipe.relatedSlugs || [],
    author: recipe.author || siteConfig.owner.authorName,
    publishedDate: recipe.publishedDate || "2026-12-20",
    updatedDate: recipe.updatedDate || "2026-12-26",
    editorialStatus: recipe.editorialStatus || "draft", // "published" | "draft"
    featured: Boolean(recipe.featured),
    popular: Boolean(recipe.popular),
    seasonal: Boolean(recipe.seasonal),
    under30: Boolean(recipe.under30 ?? prep + cook <= 30),
    healthy: Boolean(recipe.healthy),
    traditionalSweet: Boolean(recipe.traditionalSweet),
    source: "editorial",
  };
}
