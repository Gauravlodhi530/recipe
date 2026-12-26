import React from 'react';
import "../style/Home.module.scss";
import PopularRecipes from '../components/PopularRecipes';
import NewRecipes from '../components/NewRecipe';
import BreakfastRecipes from '../components/BreakfastRecipes';
import { NavLink } from 'react-router-dom';

const Home = () => {
  return (
    <div className="bg-[#020618]">
      
      {/* Hero Section */}
      <section className="relative h-[100vh] flex items-center justify-center mt-[-5px] overflow-hidden">
        {/* Background Image */}
        <img 
          src="https://ik.imagekit.io/gauravkumar007/recipe-image/poha-recipe-2.jpg?updatedAt=1755248214038" 
          alt="Delicious food" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Dark overlay with navy tint */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#050A30]/80 via-[#050A30]/60 to-[#020618]"></div>
        {/* Gold decorative vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,#050A30_100%)]"></div>
        
        <div className="relative z-10 text-center max-w-3xl px-6">
          {/* Decorative line */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#C4A44E]"></div>
            <span className="text-[#C4A44E] text-sm tracking-[0.3em] uppercase font-light">Discover Excellence</span>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#C4A44E]"></div>
          </div>
          
          <h1
            className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            <span className="text-[#E8D9C4]">Welcome to</span>
            <br />
            <span className="bg-gradient-to-r from-[#C4A44E] via-[#E8D9C4] to-[#785D32] bg-clip-text text-transparent">
              Foodie's Paradise
            </span>
          </h1>
          
          <p className="text-lg md:text-xl mb-10 text-[#E8D9C4]/70 font-light leading-relaxed">
            Discover, Cook, and Share Your Favorite Recipes
          </p>

          <NavLink to={'/recipes'}>
            <button className="group relative px-8 py-4 overflow-hidden rounded-lg font-semibold text-sm tracking-widest uppercase transition-all duration-500 bg-gradient-to-r from-[#785D32] to-[#3E160C] text-[#E8D9C4] border border-[#785D32]/50 hover:border-[#C4A44E] hover:shadow-[0_0_30px_rgba(196,164,78,0.3)]">
              <div className="absolute inset-0 bg-gradient-to-r from-[#C4A44E] to-[#785D32] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <span className="relative z-10 group-hover:text-[#050A30] transition-colors duration-500">Explore Recipes</span>
            </button>
          </NavLink>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <div className="w-5 h-8 border-2 border-[#785D32]/50 rounded-full flex justify-center pt-1.5">
            <div className="w-1 h-2 bg-[#C4A44E] rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Gold divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-[#785D32]/50 to-transparent"></div>

      <PopularRecipes />

      {/* Gold divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-[#785D32]/30 to-transparent mx-12"></div>

      <NewRecipes />

      {/* Gold divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-[#785D32]/30 to-transparent mx-12"></div>

      <BreakfastRecipes />
    </div>
  );
};

export default Home;
