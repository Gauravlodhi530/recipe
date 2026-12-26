import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, ArrowRight, BookOpen, Clock, Leaf, Sparkles } from "lucide-react";
import SEOHead from "../components/SEOHead";
import RecipeCard from "../components/RecipeCard";
import { categories } from "../data/categories";
import { publishedRecipes } from "../data/recipes";
import { cookingGuides } from "../data/guides";
import { IMAGES, FALLBACK_IMAGE } from "../utils/recipeImages";
import { siteConfig } from "../data/siteConfig";

const SectionHeader = ({ eyebrow, title, subtitle, ctaTo, ctaLabel }) => (
  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
    <div>
      {eyebrow && (
        <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-[#E65100] mb-1.5">
          {eyebrow}
        </span>
      )}
      <h2
        className="text-2xl sm:text-3xl font-bold text-[#1F2937]"
        style={{ fontFamily: "var(--font-heading)" }}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="text-sm sm:text-base text-[#4B5563] mt-1.5 max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
    {ctaTo && ctaLabel && (
      <Link
        to={ctaTo}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2E7D32] hover:text-[#1B5E20] shrink-0"
      >
        {ctaLabel}
        <ArrowRight size={16} aria-hidden="true" />
      </Link>
    )}
  </div>
);

const Home = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    navigate(trimmed ? `/recipes?q=${encodeURIComponent(trimmed)}` : "/recipes");
  };

  const featured = publishedRecipes.filter((r) => r.featured).slice(0, 4);
  const popular = publishedRecipes.filter((r) => r.popular).slice(0, 4);
  const latest = [...publishedRecipes].slice(0, 4);
  const quickMeals = publishedRecipes.filter((r) => r.under30).slice(0, 4);
  const breakfast = publishedRecipes
    .filter((r) => r.category === "Breakfast" || r.categories.includes("Breakfast"))
    .slice(0, 4);
  const lunchDinner = publishedRecipes
    .filter(
      (r) => r.categories.includes("Lunch") || r.categories.includes("Dinner")
    )
    .slice(0, 4);
  const sweets = publishedRecipes
    .filter((r) => r.traditionalSweet || r.category === "Desserts")
    .slice(0, 4);
  const healthy = publishedRecipes.filter((r) => r.healthy).slice(0, 4);
  const seasonal = publishedRecipes
    .filter((r) => r.categories.includes("Festival Recipes") || r.seasonal)
    .slice(0, 4);
  const topGuides = cookingGuides.slice(0, 3);

  return (
    <div className="bg-[#FAF8F3]">
      <SEOHead
        title="Wholesome Vegetarian Indian Recipes & Kitchen Guides"
        description="Explore complete vegetarian Indian recipes including Paneer Butter Masala, Dal Makhani, Masala Dosa, Poha, Chole Bhature and practical kitchen guides."
        path="/"
        image={IMAGES.poha}
      />

      {/* Hero Section with Search */}
      <section className="relative bg-[#1B3A1D] text-white overflow-hidden">
        <img
          src={IMAGES.poha}
          alt="Freshly cooked yellow Kanda Poha garnished with peanuts and coriander"
          width="1600"
          height="900"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#132915]/95 via-[#1B3A1D]/80 to-[#132915]/60" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] bg-white/15 backdrop-blur-sm border border-white/20 px-3 py-1.5 rounded-full text-[#DCEDC8] mb-5">
              <Leaf size={14} aria-hidden="true" />
              100% Vegetarian Recipes &amp; Guides
            </span>
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#FFFFFF] leading-tight mb-5"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Practical vegetarian recipes for everyday Indian kitchens
            </h1>
            <p className="text-base sm:text-lg text-[#E5E7EB] leading-relaxed mb-8">
              Discover step-by-step recipes with accurate measurements, clear
              cooking cues, practical tips, and simple kitchen guides—available
              free to every visitor.
            </p>

            <form
              onSubmit={handleSearch}
              role="search"
              aria-label="Search recipes"
              className="flex flex-col sm:flex-row gap-2.5 max-w-xl"
            >
              <label htmlFor="hero-search" className="sr-only">
                Search vegetarian recipes
              </label>
              <div className="relative flex-1">
                <Search
                  size={18}
                  aria-hidden="true"
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B7280]"
                />
                <input
                  id="hero-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search paneer, dosa, poha, dal, laddu..."
                  className="w-full pl-10 pr-4 py-3.5 rounded-xl bg-white text-[#1F2937] placeholder-[#6B7280] text-sm sm:text-base shadow-sm border border-transparent focus:border-[#2E7D32]"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-3.5 rounded-xl bg-[#E65100] hover:bg-[#BF360C] text-white font-semibold text-sm sm:text-base transition-colors shadow-sm shrink-0"
              >
                Find Recipes
              </button>
            </form>

            <div className="mt-6 flex flex-wrap gap-2 text-xs text-[#E5E7EB]">
              <span className="text-[#D1D5DB] py-1">Popular searches:</span>
              {["Paneer", "Dosa", "Poha", "Biryani", "Laddu"].map((term) => (
                <Link
                  key={term}
                  to={`/recipes?q=${encodeURIComponent(term)}`}
                  className="px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 transition-colors"
                >
                  {term}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Browse by Category */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <SectionHeader
          eyebrow="Explore"
          title="Browse by Category"
          subtitle="Find dishes by meal time, region, occasion, or cooking speed."
          ctaTo="/categories"
          ctaLabel="All categories"
        />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              to={`/categories/${cat.slug}`}
              className="group bg-white rounded-xl border border-[#E5E0D5] hover:border-[#2E7D32] p-4 transition-all hover:shadow-sm"
            >
              <div
                className="w-2 h-2 rounded-full mb-2.5"
                style={{ backgroundColor: cat.color }}
              />
              <h3
                className="text-sm font-bold text-[#1F2937] group-hover:text-[#2E7D32] transition-colors"
                style={{ fontFamily: "var(--font-body)" }}
              >
                {cat.name}
              </h3>
              <p className="text-xs text-[#6B7280] mt-1 line-clamp-2">
                {cat.shortDesc}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Vegetarian Recipes */}
      <section className="bg-white border-y border-[#E5E0D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
          <SectionHeader
            eyebrow="Editor's Picks"
            title="Featured Vegetarian Recipes"
            subtitle="Complete household classics with step-by-step instructions and practical cooking cues."
            ctaTo="/recipes"
            ctaLabel="View all published recipes"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((recipe) => (
              <RecipeCard key={recipe.slug} recipe={recipe} />
            ))}
          </div>
        </div>
      </section>

      {/* Quick Meals Under 30 Minutes */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <SectionHeader
          eyebrow="Weeknight Friendly"
          title="Quick Meals Under 30 Minutes"
          subtitle="Straightforward vegetarian recipes you can finish quickly on busy mornings or evenings."
          ctaTo="/categories/quick-recipes"
          ctaLabel="More quick recipes"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {quickMeals.map((recipe) => (
            <RecipeCard key={recipe.slug} recipe={recipe} />
          ))}
        </div>
      </section>

      {/* Indian Breakfast Recipes */}
      <section className="bg-[#EDF5EC] border-y border-[#D7E6D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
          <SectionHeader
            eyebrow="Morning Kitchen"
            title="Indian Breakfast Recipes"
            subtitle="Comforting poha, crisp dosas, fluffy idlis and warm parathas to start the day well."
            ctaTo="/categories/breakfast"
            ctaLabel="Explore breakfasts"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {breakfast.map((recipe) => (
              <RecipeCard key={recipe.slug} recipe={recipe} />
            ))}
          </div>
        </div>
      </section>

      {/* Lunch & Dinner Recipes */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <SectionHeader
          eyebrow="Main Course"
          title="Lunch & Dinner Recipes"
          subtitle="Satisfying dals, paneer gravies, rajma chawal and layered vegetable biryani."
          ctaTo="/categories/dinner"
          ctaLabel="Browse dinner ideas"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {lunchDinner.map((recipe) => (
            <RecipeCard key={recipe.slug} recipe={recipe} />
          ))}
        </div>
      </section>

      {/* Traditional Indian Sweets */}
      <section className="bg-[#FFF4EC] border-y border-[#F2DEC9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
          <SectionHeader
            eyebrow="Festive & Sweet"
            title="Traditional Indian Sweets"
            subtitle="Classic homemade mithai—gulab jamun, rasgulla, rava laddu and slow-simmered kheer."
            ctaTo="/categories/desserts"
            ctaLabel="View desserts"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {sweets.map((recipe) => (
              <RecipeCard key={recipe.slug} recipe={recipe} />
            ))}
          </div>
        </div>
      </section>

      {/* Healthy & Seasonal */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="mb-14">
          <SectionHeader
            eyebrow="Balanced Plates"
            title="Healthy Vegetarian Meals"
            subtitle="Light, fibre-rich everyday dishes built with lentils, fresh greens and simple tempering."
            ctaTo="/categories/healthy-recipes"
            ctaLabel="All healthy recipes"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {healthy.map((recipe) => (
              <RecipeCard key={recipe.slug} recipe={recipe} />
            ))}
          </div>
        </div>

        <div className="mb-14">
          <SectionHeader
            eyebrow="Reader Favourites"
            title="Popular & Curated Recipes"
            subtitle="Core recipes our readers explore most across North Indian, South Indian and street-food categories."
            ctaTo="/recipes"
            ctaLabel="Browse all recipes"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {popular.map((recipe) => (
              <RecipeCard key={recipe.slug} recipe={recipe} />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <SectionHeader
              eyebrow="Recently Published"
              title="Latest Additions"
              ctaTo="/recipes"
              ctaLabel="See all"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {latest.slice(0, 2).map((recipe) => (
                <RecipeCard key={recipe.slug} recipe={recipe} />
              ))}
            </div>
          </div>
          <div>
            <SectionHeader
              eyebrow="Festive & Seasonal"
              title="Seasonal Highlights"
              ctaTo="/categories/festival-recipes"
              ctaLabel="See festive"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {seasonal.slice(0, 2).map((recipe) => (
                <RecipeCard key={recipe.slug} recipe={recipe} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Cooking Guides */}
      <section className="bg-white border-y border-[#E5E0D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
          <SectionHeader
            eyebrow="Kitchen Knowledge"
            title="Cooking Tips & Kitchen Guides"
            subtitle="Learn foundational skills—from soft chapatis and fluffy basmati rice to balancing spices in curries."
            ctaTo="/guides"
            ctaLabel="All cooking guides"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {topGuides.map((guide) => (
              <article
                key={guide.slug}
                className="bg-[#FAF8F3] rounded-xl border border-[#E5E0D5] overflow-hidden flex flex-col hover:border-[#2E7D32]/40 transition-colors"
              >
                <Link to={`/guides/${guide.slug}`} className="aspect-[16/9] block overflow-hidden bg-[#EDF5EC]">
                  <img
                    src={guide.image || FALLBACK_IMAGE}
                    alt={guide.imageAlt}
                    loading="lazy"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      e.currentTarget.src = FALLBACK_IMAGE;
                    }}
                  />
                </Link>
                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-center gap-3 text-xs text-[#6B7280] mb-2">
                    <span className="font-semibold text-[#E65100]">{guide.category}</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock size={12} aria-hidden="true" />
                      {guide.readTime}
                    </span>
                  </div>
                  <h3
                    className="text-lg font-bold text-[#1F2937] mb-2 leading-snug"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    <Link
                      to={`/guides/${guide.slug}`}
                      className="hover:text-[#2E7D32] transition-colors"
                    >
                      {guide.title}
                    </Link>
                  </h3>
                  <p className="text-sm text-[#4B5563] line-clamp-2 flex-1">
                    {guide.summary}
                  </p>
                  <Link
                    to={`/guides/${guide.slug}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2E7D32] hover:text-[#1B5E20]"
                  >
                    <BookOpen size={15} aria-hidden="true" />
                    Read Guide
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* About the Publisher */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="bg-white rounded-2xl border border-[#E5E0D5] p-8 sm:p-12 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#2E7D32] mb-2">
              <Sparkles size={14} aria-hidden="true" />
              About the Publisher
            </span>
            <h2
              className="text-2xl sm:text-3xl font-bold text-[#1F2937] mb-4"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Clear, honest vegetarian cooking for everyday homes
            </h2>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              {siteConfig.name} focuses exclusively on vegetarian cooking with
              structured measurements, realistic cooking cues, common mistake
              fixes and helpful ingredient substitutions. Every public recipe is
              stored permanently in our editorial catalog—never hidden behind
              login walls or browser storage.
            </p>
            <p className="text-sm text-[#6B7280] leading-relaxed mb-6">
              {siteConfig.editorialNotice}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/about"
                className="px-5 py-2.5 rounded-lg bg-[#2E7D32] hover:bg-[#1B5E20] text-white text-sm font-semibold transition-colors"
              >
                Read Our Story
              </Link>
              <Link
                to="/editorial-policy"
                className="px-5 py-2.5 rounded-lg border border-[#E5E0D5] hover:border-[#2E7D32] text-[#1F2937] text-sm font-semibold transition-colors"
              >
                Editorial Policy
              </Link>
            </div>
          </div>
          <div className="rounded-xl overflow-hidden aspect-[4/3] bg-[#EDF5EC] border border-[#E5E0D5]">
            <img
              src={IMAGES.aboutBoard}
              alt="Fresh vegetables and herbs arranged on a wooden cutting board"
              loading="lazy"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.src = FALLBACK_IMAGE;
              }}
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
