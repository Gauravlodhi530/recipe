import React from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { ChevronRight, Clock, CheckCircle2 } from "lucide-react";
import { getGuideBySlug } from "../data/guides";
import { publishedRecipes } from "../data/recipes";
import { siteConfig } from "../data/siteConfig";
import { FALLBACK_IMAGE } from "../utils/recipeImages";
import SEOHead from "../components/SEOHead";
import AdSlot from "../components/AdSlot";
import RecipeCard from "../components/RecipeCard";
import NotFound from "./NotFound";

const GuideDetail = () => {
  const { slug } = useParams();
  const location = useLocation();
  const guide = getGuideBySlug(slug);

  if (!guide) return <NotFound />;

  const relatedRecipes = (guide.relatedRecipeSlugs || [])
    .map((s) => publishedRecipes.find((r) => r.slug === s))
    .filter(Boolean);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: guide.title,
      description: guide.summary,
      image: guide.image?.startsWith("http")
        ? [guide.image]
        : [`${siteConfig.url}${guide.image}`],
      author: {
        "@type": "Organization",
        name: guide.author || siteConfig.owner.authorName,
      },
      publisher: {
        "@type": "Organization",
        name: siteConfig.name,
      },
      datePublished: guide.publishedDate,
      dateModified: guide.updatedDate,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${siteConfig.url}/` },
        { "@type": "ListItem", position: 2, name: "Cooking Guides", item: `${siteConfig.url}/guides` },
        {
          "@type": "ListItem",
          position: 3,
          name: guide.title,
          item: `${siteConfig.url}/guides/${guide.slug}`,
        },
      ],
    },
  ];

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
      <SEOHead
        title={guide.title}
        description={guide.summary}
        path={`/guides/${guide.slug}`}
        image={guide.image}
        type="article"
        jsonLd={jsonLd}
      />

      <nav aria-label="Breadcrumb" className="text-xs text-[#6B7280] mb-5">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li><Link to="/" className="hover:text-[#2E7D32]">Home</Link></li>
          <li><ChevronRight size={12} aria-hidden="true" /></li>
          <li><Link to="/guides" className="hover:text-[#2E7D32]">Cooking Guides</Link></li>
          <li><ChevronRight size={12} aria-hidden="true" /></li>
          <li className="text-[#1F2937] font-medium" aria-current="page">{guide.title}</li>
        </ol>
      </nav>

      <header className="mb-8">
        <div className="flex flex-wrap items-center gap-3 text-xs text-[#6B7280] mb-3">
          <span className="font-semibold uppercase tracking-wider text-[#E65100] bg-[#FFF4EC] px-2.5 py-1 rounded-full">
            {guide.category}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock size={12} aria-hidden="true" />
            {guide.readTime}
          </span>
        </div>

        <h1
          className="text-3xl sm:text-4xl font-bold text-[#1F2937] mb-3"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          {guide.title}
        </h1>
        <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed mb-4">
          {guide.summary}
        </p>

        <div className="text-xs text-[#6B7280] flex flex-wrap gap-4">
          <span>
            By <Link to="/author" className="font-semibold text-[#1F2937] hover:text-[#2E7D32]">{guide.author}</Link>
          </span>
          <span>Published: <time dateTime={guide.publishedDate}>{guide.publishedDate}</time></span>
          <span>Updated: <time dateTime={guide.updatedDate}>{guide.updatedDate}</time></span>
        </div>
      </header>

      <figure className="mb-8 aspect-[16/9] rounded-2xl overflow-hidden bg-[#EDF5EC] border border-[#E5E0D5]">
        <img
          src={guide.image || FALLBACK_IMAGE}
          alt={guide.imageAlt}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.currentTarget.src = FALLBACK_IMAGE;
          }}
        />
      </figure>

      <div className="space-y-7 mb-10">
        {guide.sections.map((section) => (
          <section key={section.heading}>
            <h2
              className="text-2xl font-bold text-[#1F2937] mb-2"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {section.heading}
            </h2>
            <p className="text-[#374151] leading-relaxed">{section.body}</p>
          </section>
        ))}
      </div>

      {guide.keyTakeaways?.length > 0 && (
        <section className="bg-[#EDF5EC] border border-[#D7E6D5] rounded-xl p-6 mb-10">
          <h2
            className="text-xl font-bold text-[#1F2937] mb-3"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Key Takeaways
          </h2>
          <ul className="space-y-2 text-sm text-[#1F2937]">
            {guide.keyTakeaways.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckCircle2 size={16} className="text-[#2E7D32] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Policy-safe AdSlot */}
      <AdSlot
        slotId=""
        pathname={location.pathname}
        pageType="guide-detail"
        content={guide}
      />

      {relatedRecipes.length > 0 && (
        <section className="pt-8 border-t border-[#E5E0D5]">
          <h2
            className="text-2xl font-bold text-[#1F2937] mb-5"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Recipes to Practice This Guide
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {relatedRecipes.map((recipe) => (
              <RecipeCard key={recipe.slug} recipe={recipe} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
};

export default GuideDetail;
