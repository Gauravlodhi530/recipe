import React, { useContext, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { recipecontext } from "../Context/Recipescontext";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

const SingleRecipe = () => {
  const navigate = useNavigate();
  const { data, setdata } = useContext(recipecontext);
  const params = useParams();

  useEffect(() => {
    const savedRecipes = localStorage.getItem("recipes");
    if (savedRecipes) {
      setdata(JSON.parse(savedRecipes));
    }
  }, [setdata]);

  const recipe = data.find((r) => String(r.id) === String(params.id));

  const { register, handleSubmit } = useForm({
    defaultValues: {
      title: recipe?.title,
      image: recipe?.image,
      chef: recipe?.chef,
      des: recipe?.des,
      ing: recipe?.ing,
      ins: recipe?.ins,
      cat: recipe?.cat,
    },
  });

  const UpdateHandler = (updatedRecipe) => {
    const Index = data.findIndex((r) => String(r.id) === String(params.id));
    const copydata = [...data];
    copydata[Index] = { ...copydata[Index], ...updatedRecipe };
    setdata(copydata);
    toast.success("Recipe updated successfully!");
    localStorage.setItem("recipes", JSON.stringify(copydata));
    navigate("/recipes");
  };

  const DeleteHandler = () => {
    const filteredData = data.filter(
      (recipe) => String(recipe.id) !== String(params.id)
    );
    setdata(filteredData);
    toast.success("Recipe deleted successfully!");
    localStorage.setItem("recipes", JSON.stringify(filteredData));
    navigate("/recipes");
  };

  return recipe ? (
    <div className="w-full max-w-7xl mx-auto my-10 grid md:grid-cols-2 gap-8 p-6 bg-[#020618] min-h-screen">
      {/* Left section - Recipe Preview */}
      <div className="flex flex-col">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#C4A44E]"></div>
          <span className="text-[#C4A44E] text-xs tracking-[0.3em] uppercase">Recipe Detail</span>
        </div>

        <h1
          className="text-4xl font-bold text-[#E8D9C4] tracking-tight"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          {recipe?.title}
        </h1>
        <p className="mt-2 text-[#E8D9C4]/50 text-sm">
          Chef: <span className="text-[#C4A44E] font-medium">{recipe?.chef}</span>
        </p>

        <div className="relative mt-5 rounded-xl overflow-hidden">
          <img
            className="w-full h-80 object-cover"
            src={recipe.image}
            alt={recipe?.title}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050A30]/40 to-transparent"></div>
        </div>

        <h4
          className="text-[#C4A44E] mt-6 text-xl font-semibold"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Description
        </h4>
        <p className="text-[#E8D9C4]/60 leading-relaxed mt-1">{recipe?.des}</p>

        <h4
          className="text-[#C4A44E] mt-5 text-xl font-semibold"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Ingredients
        </h4>
        <p className="text-[#E8D9C4]/60 leading-relaxed mt-1">{recipe?.ing}</p>

        <h4
          className="text-[#C4A44E] mt-5 text-xl font-semibold"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Instructions
        </h4>
        <p className="text-[#E8D9C4]/60 leading-relaxed mt-1">{recipe?.ins}</p>
      </div>

      {/* Right section - Edit Form */}
      <form
        className="bg-[#0C1445]/60 text-[#E8D9C4] p-6 rounded-2xl border border-[#785D32]/20 space-y-4 backdrop-blur-sm h-fit sticky top-24"
        onSubmit={handleSubmit(UpdateHandler)}
      >
        <h2
          className="text-2xl font-semibold text-[#C4A44E] mb-4"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Edit Recipe
        </h2>

        {[
          { name: "image", placeholder: "Enter image URL", type: "url" },
          { name: "title", placeholder: "Recipe Title", type: "text" },
          { name: "chef", placeholder: "Chef Name", type: "text" },
        ].map((field) => (
          <div key={field.name}>
            <input
              {...register(field.name)}
              type={field.type}
              placeholder={field.placeholder}
              className="w-full px-4 py-2.5 border border-[#785D32]/30 rounded-lg bg-[#050A30]/80 text-[#E8D9C4] placeholder-[#E8D9C4]/30 focus:outline-none focus:ring-2 focus:ring-[#C4A44E]/50 focus:border-[#C4A44E] transition-all duration-300"
            />
          </div>
        ))}

        <textarea
          {...register("des")}
          placeholder="Enter description"
          rows="3"
          className="w-full px-4 py-2.5 border border-[#785D32]/30 rounded-lg bg-[#050A30]/80 text-[#E8D9C4] placeholder-[#E8D9C4]/30 focus:outline-none focus:ring-2 focus:ring-[#C4A44E]/50 focus:border-[#C4A44E] transition-all duration-300"
        />

        <textarea
          {...register("ing")}
          placeholder="Ingredients (comma separated)"
          rows="2"
          className="w-full px-4 py-2.5 border border-[#785D32]/30 rounded-lg bg-[#050A30]/80 text-[#E8D9C4] placeholder-[#E8D9C4]/30 focus:outline-none focus:ring-2 focus:ring-[#C4A44E]/50 focus:border-[#C4A44E] transition-all duration-300"
        />

        <textarea
          {...register("ins")}
          placeholder="Instructions (comma separated)"
          rows="3"
          className="w-full px-4 py-2.5 border border-[#785D32]/30 rounded-lg bg-[#050A30]/80 text-[#E8D9C4] placeholder-[#E8D9C4]/30 focus:outline-none focus:ring-2 focus:ring-[#C4A44E]/50 focus:border-[#C4A44E] transition-all duration-300"
        />

        <select
          {...register("cat")}
          className="w-full px-4 py-2.5 border border-[#785D32]/30 rounded-lg bg-[#050A30]/80 text-[#E8D9C4] focus:outline-none focus:ring-2 focus:ring-[#C4A44E]/50 focus:border-[#C4A44E] transition-all duration-300"
        >
          <option value="#">Select Category</option>
          <option value="breakfast">Breakfast</option>
          <option value="lunch">Lunch</option>
          <option value="supper">Supper</option>
          <option value="dinner">Dinner</option>
        </select>

        <div className="flex gap-4 pt-2">
          <button
            type="submit"
            className="flex-1 px-5 py-2.5 bg-gradient-to-r from-[#785D32] to-[#C4A44E] hover:from-[#C4A44E] hover:to-[#785D32] text-[#050A30] font-semibold rounded-lg shadow-lg transition-all duration-500 hover:shadow-[0_0_20px_rgba(196,164,78,0.3)]"
          >
            Update Recipe
          </button>
          <button
            type="button"
            onClick={DeleteHandler}
            className="flex-1 px-5 py-2.5 bg-gradient-to-r from-[#3E160C] to-[#6B2015] hover:from-[#6B2015] hover:to-[#3E160C] text-[#E8D9C4] font-semibold rounded-lg shadow-lg transition-all duration-500 border border-[#3E160C]/50 hover:border-[#E8D9C4]/20"
          >
            Delete Recipe
          </button>
        </div>
      </form>
    </div>
  ) : (
    <div className="flex items-center justify-center h-[60vh] bg-[#020618]">
      <p className="text-center text-[#E8D9C4]/50">Loading recipe...</p>
    </div>
  );
};

export default SingleRecipe;
