import { useContext } from "react";
import { recipecontext } from "../Context/Recipescontext";
import RecipeCard from "../components/RecipeCard";

const Recipes = () => {
  const { data } = useContext(recipecontext); 
  const categories = [...new Set(data.map((r) => r.category))];

  if (!data || data.length === 0) {
    return (
      <div className="flex flex-col h-[65vh] items-center justify-center text-center bg-[#020618]">
        <div className="text-[#C4A44E] text-5xl mb-4">✦</div>
        <h2
          className="text-2xl font-bold text-[#E8D9C4]"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          No Recipes Found!
        </h2>
        <p className="text-[#E8D9C4]/50 mt-2">
          Looks like you haven't added any recipes yet.<br />
          Start by creating your first recipe!
        </p>
      </div>
    );
  }

  return (
    <div className="px-4 md:px-8 py-8 bg-[#020618] min-h-screen max-w-7xl mx-auto">
      {/* Page header */}
      <div className="mb-10 text-center">
        <div className="flex items-center justify-center gap-4 mb-3">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#C4A44E]"></div>
          <span className="text-[#C4A44E] text-xs tracking-[0.3em] uppercase">Our Collection</span>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#C4A44E]"></div>
        </div>
        <h1
          className="text-3xl md:text-4xl font-bold text-[#E8D9C4]"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          All <span className="bg-gradient-to-r from-[#C4A44E] to-[#785D32] bg-clip-text text-transparent">Recipes</span>
        </h1>
      </div>

      {categories.map((cat) => (
        <div key={cat} className="mb-10">
          <div className="flex items-center gap-4 mb-6">
            <h2
              className="text-xl font-bold text-[#C4A44E] tracking-wide uppercase"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {cat}
            </h2>
            <div className="h-px flex-1 bg-gradient-to-r from-[#785D32]/40 to-transparent"></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {data
              .filter((recipe) => recipe.category === cat)
              .map((recipe) => (
                <RecipeCard key={recipe.id} recipe={recipe} />
              ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Recipes;
