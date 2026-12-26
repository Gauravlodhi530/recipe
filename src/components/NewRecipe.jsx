import React from "react";

// Sample Data for demonstration
const recipes = [
  {
    id: 1,
    title: "Gucchi Mushroom Recipe (Morel Mushroom Rice)",
    image: "https://ik.imagekit.io/gauravkumar007/recipe-image/chickenmorels2-scaled-e1680012817282.webp?updatedAt=1757928645812",
  },
  {
    id: 2,
    title: "Allam Pachadi (Ginger Chutney)",
    image: "https://ik.imagekit.io/gauravkumar007/recipe-image/R.jpg?updatedAt=1757928730889",
  },
  {
    id: 3,
    title: "Chole Bhature | Chana Bhatura",
    image: "https://ik.imagekit.io/gauravkumar007/recipe-image/OIP.webp?updatedAt=1757928882121",
  },
  {
    id: 4,
    title: "Ragda Patties Recipe (Mumbai Style Ragda Pattice)",
    image: "https://ik.imagekit.io/gauravkumar007/recipe-image/image.webp?updatedAt=1757928948242",
  },
];

const NewRecipes = ({ data = recipes }) => {
  return (
    <section className="py-16 px-4 md:px-12 max-w-7xl mx-auto">
      {/* Section header */}
      <div className="flex items-center gap-4 mb-3">
        <div className="h-px flex-1 bg-gradient-to-r from-[#785D32]/50 to-transparent"></div>
        <span className="text-[#C4A44E] text-xs tracking-[0.3em] uppercase">Fresh Additions</span>
        <div className="h-px flex-1 bg-gradient-to-l from-[#785D32]/50 to-transparent"></div>
      </div>
      <h2
        className="text-3xl md:text-4xl font-bold mb-4 text-[#E8D9C4] text-center"
        style={{ fontFamily: "'Playfair Display', serif" }}
      >
        New <span className="bg-gradient-to-r from-[#C4A44E] to-[#785D32] bg-clip-text text-transparent">Recipes</span>
      </h2>
      <p className="text-[#E8D9C4]/50 mb-12 max-w-4xl mx-auto text-lg text-center leading-relaxed">
        Explore newly added, retested, or improved recipes from my collection of
        vegetarian food. These recipes reflect both traditional techniques and
        modern twists on vegetarian cuisine.
      </p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {data.map((recipe) => (
          <div
            key={recipe.id}
            className="group flex flex-col items-center bg-[#0C1445]/40 rounded-xl border border-[#785D32]/15 hover:border-[#C4A44E]/40 transition-all duration-500 p-3 hover:shadow-[0_8px_30px_rgba(120,93,50,0.15)] hover:-translate-y-1"
          >
            <div className="relative w-full h-48 overflow-hidden rounded-lg">
              <img
                src={recipe.image}
                alt={recipe.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050A30]/60 to-transparent"></div>
            </div>
            <div
              className="text-center font-medium text-[#E8D9C4] text-sm mt-4 line-clamp-2"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {recipe.title}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default NewRecipes;
