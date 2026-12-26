import React from "react";
import { Link } from "react-router-dom";
import { Leaf } from "lucide-react";
import { siteConfig } from "../data/siteConfig";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#1F2937] text-[#F3F4F6] mt-16 border-t border-[#374151]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Brand */}
        <div>
          <Link to="/" className="inline-flex items-center gap-2.5 mb-3">
            <span className="w-8 h-8 rounded-full bg-[#2E7D32] text-white flex items-center justify-center">
              <Leaf size={16} aria-hidden="true" />
            </span>
            <span
              className="text-xl font-bold text-white"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {siteConfig.name}
            </span>
          </Link>
          <p className="text-sm text-[#D1D5DB] leading-relaxed">
            Practical vegetarian Indian recipes, clear kitchen guides, and
            everyday meal ideas written in simple Indian English.
          </p>
        </div>

        {/* Explore */}
        <div>
          <h3
            className="text-sm font-semibold uppercase tracking-wider text-white mb-3"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Explore Recipes
          </h3>
          <ul className="space-y-2 text-sm text-[#D1D5DB]">
            <li><Link to="/recipes" className="hover:text-[#81C784] transition-colors">All Published Recipes</Link></li>
            <li><Link to="/categories" className="hover:text-[#81C784] transition-colors">Browse by Category</Link></li>
            <li><Link to="/categories/breakfast" className="hover:text-[#81C784] transition-colors">Indian Breakfast</Link></li>
            <li><Link to="/categories/quick-recipes" className="hover:text-[#81C784] transition-colors">Quick Under 30 Min</Link></li>
            <li><Link to="/categories/desserts" className="hover:text-[#81C784] transition-colors">Traditional Sweets</Link></li>
          </ul>
        </div>

        {/* Learn & Publisher */}
        <div>
          <h3
            className="text-sm font-semibold uppercase tracking-wider text-white mb-3"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Learn &amp; About
          </h3>
          <ul className="space-y-2 text-sm text-[#D1D5DB]">
            <li><Link to="/guides" className="hover:text-[#81C784] transition-colors">Cooking Guides</Link></li>
            <li><Link to="/about" className="hover:text-[#81C784] transition-colors">About Us</Link></li>
            <li><Link to="/author" className="hover:text-[#81C784] transition-colors">Editorial Team</Link></li>
            <li><Link to="/editorial-policy" className="hover:text-[#81C784] transition-colors">Editorial Policy</Link></li>
            <li><Link to="/contact" className="hover:text-[#81C784] transition-colors">Contact Us</Link></li>
          </ul>
        </div>

        {/* Policies */}
        <div>
          <h3
            className="text-sm font-semibold uppercase tracking-wider text-white mb-3"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Policies &amp; Help
          </h3>
          <ul className="space-y-2 text-sm text-[#D1D5DB]">
            <li><Link to="/privacy-policy" className="hover:text-[#81C784] transition-colors">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-[#81C784] transition-colors">Terms &amp; Conditions</Link></li>
            <li><Link to="/disclaimer" className="hover:text-[#81C784] transition-colors">Disclaimer</Link></li>
            <li><Link to="/cookie-policy" className="hover:text-[#81C784] transition-colors">Cookie Policy</Link></li>
            <li><Link to="/accessibility" className="hover:text-[#81C784] transition-colors">Accessibility Statement</Link></li>
            <li><Link to="/sitemap" className="hover:text-[#81C784] transition-colors">HTML Sitemap</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#374151] bg-[#111827]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#9CA3AF]">
          <span>© {year} {siteConfig.name}. All rights reserved.</span>
          <span className="flex items-center gap-4">
            <Link to="/my-recipes" className="hover:text-white transition-colors">My Saved Recipes</Link>
            <Link to="/editorial-drafts" className="hover:text-white transition-colors">Editorial Review Queue</Link>
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
