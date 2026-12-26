/**
 * Centralised site configuration.
 * Missing owner/legal details are explicitly flagged as empty/placeholder-free
 * so no fabricated identities, emails, or addresses are published.
 */
export const siteConfig = {
  name: "Foodie",
  tagline: "Wholesome Vegetarian Recipes & Practical Indian Kitchen Guides",
  url: "https://foodie-recipe-website.netlify.app",
  language: "en-IN",
  locale: "en_IN",
  defaultImage:
    "https://ik.imagekit.io/gauravkumar007/recipe-image/poha-recipe-2.jpg?updatedAt=1755248214038",
  // Owner details to be completed by the site publisher before final AdSense review.
  owner: {
    publisherName: "Foodie Editorial Desk",
    authorName: "Foodie Editorial Team",
    contactEmail: "", // [OWNER ACTION REQUIRED] Add a verified contact email address
    businessAddress: "", // [OWNER ACTION REQUIRED] Add mailing/business address if applicable
    socialLinks: [], // Only add real, active social profile URLs here
  },
  // AdSense settings — keep adClient empty until publisher ID is configured in dashboard.
  ads: {
    enabled: false, // Master kill-switch; defaults to false
    clientId: "", // e.g. "ca-pub-XXXXXXXXXXXXXXXX" — add only after policy compliance
    showDiagnosticsInDev: true,
  },
  editorialNotice:
    "Recipes marked 'Published' have been structured for clarity with standard kitchen measurements and cooking cues. Recipes marked 'Draft' remain unpublished for public feeds until manual kitchen review.",
};
