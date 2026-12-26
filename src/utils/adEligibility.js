import { siteConfig } from "../data/siteConfig";

/**
 * Centralised Google AdSense eligibility gate.
 *
 * DEFAULT IS STRICTLY FALSE.
 * Advertising is eligible ONLY on complete, published, reviewed
 * editorial recipe detail pages and substantial cooking guides.
 *
 * Excluded (always false):
 * - Create / Edit Recipe
 * - Login / registration
 * - Contact forms
 * - Search results
 * - Empty categories / no results pages
 * - Loading screens, error pages, 404 pages, thank you pages
 * - Draft recipes & unreviewed user-created recipes
 * - Privacy, Terms, Disclaimer, Cookie, Editorial, Accessibility, Author, Sitemap
 * - Navigation-only screens
 */
export const EXCLUDED_ROUTE_PATTERNS = [
  /^\/$/, // Homepage (navigation + curated hub — conservative ad-free choice)
  /^\/recipes\/?$/, // Browse/search/filter listing
  /^\/categories(\/.*)?$/, // Category hubs & empty category states
  /^\/create-recipe\/?$/,
  /^\/my-recipes(\/.*)?$/,
  /^\/edit-recipe(\/.*)?$/,
  /^\/contact\/?$/,
  /^\/about\/?$/,
  /^\/author\/?$/,
  /^\/editorial-policy\/?$/,
  /^\/editorial-drafts\/?$/,
  /^\/privacy-policy\/?$/,
  /^\/terms\/?$/,
  /^\/disclaimer\/?$/,
  /^\/cookie-policy\/?$/,
  /^\/accessibility\/?$/,
  /^\/press-media\/?$/,
  /^\/sitemap\/?$/,
  /^\/404\/?$/,
];

export function isRouteExplicitlyExcluded(pathname = "") {
  const clean = pathname.split("?")[0].split("#")[0];
  return EXCLUDED_ROUTE_PATTERNS.some((pattern) => pattern.test(clean));
}

export function isRecipeContentComplete(recipe) {
  if (!recipe) return false;
  if (recipe.source !== "editorial") return false;
  if (recipe.editorialStatus !== "published") return false;
  if (!recipe.title || !recipe.intro || recipe.intro.length < 80) return false;
  if (!Array.isArray(recipe.ingredients) || recipe.ingredients.length < 3) return false;
  if (!Array.isArray(recipe.instructions) || recipe.instructions.length < 3) return false;
  return true;
}

export function isGuideContentComplete(guide) {
  if (!guide) return false;
  if (guide.editorialStatus !== "published") return false;
  if (!guide.title || !guide.summary || guide.summary.length < 40) return false;
  if (!Array.isArray(guide.sections) || guide.sections.length < 2) return false;
  return true;
}

/**
 * Main decision function.
 * Always defaults to FALSE unless every conservative policy condition passes.
 */
export function evaluateAdEligibility({
  pathname = "",
  pageType = "other", // "recipe-detail" | "guide-detail" | "other"
  content = null,
  isLoading = false,
  hasError = false,
  isEmpty = false,
  hasSearchQuery = false,
} = {}) {
  // Default fail-closed guards
  if (!pathname || isLoading || hasError || isEmpty || hasSearchQuery) {
    return { eligible: false, reason: "Non-content or transitional page state" };
  }

  if (isRouteExplicitlyExcluded(pathname)) {
    return { eligible: false, reason: "Route is explicitly excluded by policy" };
  }

  if (pageType === "recipe-detail") {
    if (!isRecipeContentComplete(content)) {
      return { eligible: false, reason: "Recipe is draft, user-submitted, or incomplete" };
    }
    return {
      eligible: Boolean(siteConfig.ads.enabled && siteConfig.ads.clientId),
      contentEligible: true,
      reason:
        siteConfig.ads.enabled && siteConfig.ads.clientId
          ? "Eligible published editorial recipe"
          : "Content eligible; AdSense clientId/enabled switch is currently OFF",
    };
  }

  if (pageType === "guide-detail") {
    if (!isGuideContentComplete(content)) {
      return { eligible: false, reason: "Guide is draft or incomplete" };
    }
    return {
      eligible: Boolean(siteConfig.ads.enabled && siteConfig.ads.clientId),
      contentEligible: true,
      reason:
        siteConfig.ads.enabled && siteConfig.ads.clientId
          ? "Eligible published cooking guide"
          : "Content eligible; AdSense clientId/enabled switch is currently OFF",
    };
  }

  return { eligible: false, reason: "Default policy: ad eligibility is FALSE" };
}
