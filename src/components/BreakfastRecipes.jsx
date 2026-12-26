import React from "react";

// Sample recipes data
const breakfastRecipes = [
  {
    id: 1,
    title: "Masala Dosa Recipe",
    image: "https://ik.imagekit.io/gauravkumar007/recipe-image/6093dc1d77053892307086.jpg?updatedAt=1757929041177",
  },
  {
    id: 2,
    title: "32 Oats Recipes",
    image: "https://ik.imagekit.io/gauravkumar007/recipe-image/oats-chivda-recipes(1).jpg?updatedAt=1757929111017",
  },
  {
    id: 3,
    title: "Rava Dosa Recipe",
    image: "https://ik.imagekit.io/gauravkumar007/recipe-image/Rava-Dosa-Recipe.jpg?updatedAt=1757929185506",
  },
  {
    id: 4,
    title: "Medu Vada Recipe (Garelu)",
    image: "https://ik.imagekit.io/gauravkumar007/recipe-image/22c3b7e9c6aa727c9168656c4e1ac0e6.jpg?updatedAt=1757929245010",
  },
];

const BreakfastRecipes = ({ data = breakfastRecipes }) => (
  <section className="py-16 px-4 md:px-12 max-w-7xl mx-auto">
    {/* Section header */}
    <div className="flex items-center gap-4 mb-3">
      <div className="h-px flex-1 bg-gradient-to-r from-[#785D32]/50 to-transparent"></div>
      <span className="text-[#C4A44E] text-xs tracking-[0.3em] uppercase">Morning Delights</span>
      <div className="h-px flex-1 bg-gradient-to-l from-[#785D32]/50 to-transparent"></div>
    </div>
    <h2
      className="text-2xl md:text-4xl font-bold mb-4 text-[#E8D9C4] text-center"
      style={{ fontFamily: "'Playfair Display', serif" }}
    >
      Breakfast <span className="bg-gradient-to-r from-[#C4A44E] to-[#785D32] bg-clip-text text-transparent">Recipes</span>
    </h2>
    <p className="text-[#E8D9C4]/50 mb-12 max-w-5xl mx-auto text-lg text-center leading-relaxed">
      Explore comforting and wholesome Indian breakfast recipes, from poha and upma to parathas and idli. 
      Perfect for busy mornings or relaxed weekend brunches.
    </p>

    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
      {data.map(recipe => (
        <div
          key={recipe.id}
          className="group bg-[#0C1445]/40 rounded-xl border border-[#785D32]/15 p-2 flex flex-col items-center hover:border-[#C4A44E]/40 transition-all duration-500 hover:shadow-[0_8px_30px_rgba(120,93,50,0.15)] hover:-translate-y-1"
        >
          <div className="w-full h-40 overflow-hidden rounded-lg relative">
            <img
              src={recipe.image}
              alt={recipe.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050A30]/50 to-transparent"></div>
          </div>
          <div
            className="px-2 py-3 font-semibold text-center text-[#E8D9C4] text-sm"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {recipe.title}
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default BreakfastRecipes;
