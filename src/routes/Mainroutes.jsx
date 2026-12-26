import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "../Pages/Home";
import About from "../Pages/About";
import Recipes from "../Pages/Recipes";
import SingleRecipe from "../Pages/SingleRecipe";
import Categories from "../Pages/Categories";
import Guides from "../Pages/Guides";
import GuideDetail from "../Pages/GuideDetail";
import Create from "../Pages/Create";
import MyRecipes from "../Pages/MyRecipes";
import EditorialDrafts from "../Pages/EditorialDrafts";
import Contact from "../Pages/Contact";
import Author from "../Pages/Author";
import EditorialPolicy from "../Pages/EditorialPolicy";
import PrivacyPolicy from "../Pages/PrivacyPolicy";
import TermsConditions from "../Pages/TermsConditions";
import Disclaimer from "../Pages/Disclaimer";
import CookiePolicy from "../Pages/CookiePolicy";
import Accessibility from "../Pages/Accessibility";
import PressMedia from "../Pages/PressMedia";
import HtmlSitemap from "../Pages/HtmlSitemap";
import NotFound from "../Pages/NotFound";

const Mainroutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/recipes" element={<Recipes />} />
      <Route path="/recipes/:slug" element={<SingleRecipe />} />
      {/* Legacy route preserved for backward compatibility */}
      <Route path="/recipe/detail/:id" element={<SingleRecipe />} />

      <Route path="/categories" element={<Categories />} />
      <Route path="/categories/:slug" element={<Categories />} />

      <Route path="/guides" element={<Guides />} />
      <Route path="/guides/:slug" element={<GuideDetail />} />

      <Route path="/about" element={<About />} />
      <Route path="/author" element={<Author />} />
      <Route path="/editorial-policy" element={<EditorialPolicy />} />
      <Route path="/editorial-drafts" element={<EditorialDrafts />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/press-media" element={<PressMedia />} />

      <Route path="/create-recipe" element={<Create />} />
      <Route path="/my-recipes" element={<MyRecipes />} />

      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      <Route path="/terms" element={<TermsConditions />} />
      <Route path="/disclaimer" element={<Disclaimer />} />
      <Route path="/cookie-policy" element={<CookiePolicy />} />
      <Route path="/accessibility" element={<Accessibility />} />
      <Route path="/sitemap" element={<HtmlSitemap />} />

      {/* Explicit 404 fallback */}
      <Route path="/404" element={<NotFound />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default Mainroutes;
