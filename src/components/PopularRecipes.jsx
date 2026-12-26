import { useContext } from "react";
import { recipecontext } from "../Context/Recipescontext";

const PopularRecipes = ({ recipe }) => {
  const { data } = useContext(recipecontext);

  const recipes = [
    {
      id: 1,
      title: "Classic Margherita Pizza",
      img: "https://ik.imagekit.io/gauravkumar007/recipe-image/photo-1732827095461-db5644590a63.avif?updatedAt=1757928090809",
      des: "Fresh tomatoes, mozzarella & basil.",
    },
    {
      id: 2,
      title: "Creamy Mushroom Pasta",
      img: "https://ik.imagekit.io/gauravkumar007/recipe-image/premium_photo-1694850980331-fd0dd7f6617b.avif?updatedAt=1757928299870",
      des: "Rich & creamy Italian pasta.",
    },
    {
      id: 3,
      title: "Avocado Toast Special",
      img: "https://ik.imagekit.io/gauravkumar007/recipe-image/photo-1752095809157-9dd2e2dfae8b.avif?updatedAt=1757928391774",
      des: "Healthy breakfast with a twist.",
    },
    {
      id: 4,
      title: "Rava Laddu",
      img: "https://ik.imagekit.io/gauravkumar007/recipe-image/rava-laddu-recipe.webp?updatedAt=1755248217601",
      des: "Sweet semolina balls with nuts.",
    },
  ];

  return (
    <div className="bg-[#020618]">
      {/* Recipes Grid */}
      <section className="py-16 px-6 md:px-12 max-w-7xl mx-auto">
        {/* Section header */}
        <div className="flex items-center gap-4 mb-3">
          <div className="h-px flex-1 bg-gradient-to-r from-[#785D32]/50 to-transparent"></div>
          <span className="text-[#C4A44E] text-xs tracking-[0.3em] uppercase">Curated Collection</span>
          <div className="h-px flex-1 bg-gradient-to-l from-[#785D32]/50 to-transparent"></div>
        </div>
        <h2
          className="text-3xl md:text-4xl font-bold text-[#E8D9C4] mb-10 text-center"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Popular <span className="bg-gradient-to-r from-[#C4A44E] to-[#785D32] bg-clip-text text-transparent">Recipes</span>
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {recipes.map((recipe) => (
            <div
              key={recipe.id}
              className="group bg-[#0C1445]/60 rounded-xl overflow-hidden border border-[#785D32]/20 hover:border-[#C4A44E]/50 transition-all duration-500 hover:shadow-[0_8px_30px_rgba(120,93,50,0.2)] hover:-translate-y-1"
            >
              <div className="relative overflow-hidden h-48">
                <img
                  src={recipe.img}
                  alt={recipe.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050A30] via-transparent to-transparent opacity-60"></div>
              </div>
              <div className="p-4">
                <h3
                  className="text-lg font-semibold text-[#E8D9C4] mb-1 line-clamp-1"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {recipe.title}
                </h3>
                <p className="text-[#E8D9C4]/50 text-sm">{recipe.des}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

//  <div className="px-2">
//       <h2 className="text-xl font-bold mb-2">Popular Recipes</h2>
//       <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
//         {popularRecipes.length > 0 ? (
//           popularRecipes.map((recipe) => (
//             <RecipeCard key={recipe.id} recipe={recipe} />
//           ))
//         ) : (
//           <p>No popular recipes yet.</p>
//         )}
//       </div>
//     </div>

export default PopularRecipes;
