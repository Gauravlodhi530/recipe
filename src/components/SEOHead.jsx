import { useEffect } from "react";
import { siteConfig } from "../data/siteConfig";

function setMetaTag(selector, attrName, attrValue, content) {
  if (!content) return;
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setCanonical(url) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", url);
}

/**
 * Lightweight React 19 compatible SEO metadata + JSON-LD manager.
 * Updates title, meta description, canonical, Open Graph, robots and structured data.
 */
const SEOHead = ({
  title,
  description,
  path = "/",
  image,
  type = "website",
  noIndex = false,
  jsonLd = null,
}) => {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | ${siteConfig.name}`
      : `${siteConfig.name} — ${siteConfig.tagline}`;
    const canonicalUrl = `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
    const ogImage =
      image && /^https?:\/\//i.test(image)
        ? image
        : image && image.startsWith("/")
        ? `${siteConfig.url}${image}`
        : siteConfig.defaultImage;

    document.title = fullTitle;
    setMetaTag('meta[name="description"]', "name", "description", description || siteConfig.tagline);
    setMetaTag('meta[name="robots"]', "name", "robots", noIndex ? "noindex, nofollow" : "index, follow");
    setCanonical(canonicalUrl);

    setMetaTag('meta[property="og:title"]', "property", "og:title", fullTitle);
    setMetaTag('meta[property="og:description"]', "property", "og:description", description || siteConfig.tagline);
    setMetaTag('meta[property="og:type"]', "property", "og:type", type);
    setMetaTag('meta[property="og:url"]', "property", "og:url", canonicalUrl);
    setMetaTag('meta[property="og:image"]', "property", "og:image", ogImage);
    setMetaTag('meta[property="og:site_name"]', "property", "og:site_name", siteConfig.name);

    setMetaTag('meta[name="twitter:card"]', "name", "twitter:card", "summary_large_image");
    setMetaTag('meta[name="twitter:title"]', "name", "twitter:title", fullTitle);
    setMetaTag('meta[name="twitter:description"]', "name", "twitter:description", description || siteConfig.tagline);

    // Structured data cleanup + injection
    const existingScripts = document.head.querySelectorAll('script[data-foodie-jsonld="true"]');
    existingScripts.forEach((s) => s.remove());

    if (jsonLd) {
      const items = Array.isArray(jsonLd) ? jsonLd : [jsonLd];
      items.forEach((item) => {
        const script = document.createElement("script");
        script.type = "application/ld+json";
        script.setAttribute("data-foodie-jsonld", "true");
        script.textContent = JSON.stringify(item);
        document.head.appendChild(script);
      });
    }

    return () => {
      const stale = document.head.querySelectorAll('script[data-foodie-jsonld="true"]');
      stale.forEach((s) => s.remove());
    };
  }, [title, description, path, image, type, noIndex, jsonLd]);

  return null;
};

export default SEOHead;
