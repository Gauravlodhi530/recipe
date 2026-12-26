import React, { useContext } from "react";
import { nanoid } from "nanoid/non-secure";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { ShieldCheck } from "lucide-react";
import { recipecontext } from "../Context/Recipescontext";
import { categories } from "../data/categories";
import SEOHead from "../components/SEOHead";

const Create = () => {
  const navigate = useNavigate();
  const { addUserRecipe } = useContext(recipecontext);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (formData) => {
    const newRecipe = {
      id: `user-${nanoid(8)}`,
      title: formData.title.trim(),
      chef: formData.chef.trim(),
      image: formData.image.trim(),
      des: formData.des.trim(),
      ing: formData.ing.trim(),
      ins: formData.ins.trim(),
      category: formData.category,
      prepTime: Number(formData.prepTime) || 15,
      cookTime: Number(formData.cookTime) || 20,
      difficulty: formData.difficulty || "Easy",
    };

    addUserRecipe(newRecipe);
    toast.success("Personal recipe saved to your browser under My Recipes!");
    reset();
    navigate("/my-recipes");
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
      <SEOHead
        title="Add Personal Recipe"
        description="Save your own vegetarian recipe privately in your browser without altering the public editorial library."
        path="/create-recipe"
        noIndex={true}
      />

      <header className="mb-6">
        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E65100]">
          Personal Kitchen Notebook
        </span>
        <h1
          className="text-3xl font-bold text-[#1F2937] mt-1"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          Submit a Personal Recipe
        </h1>
        <p className="text-sm text-[#4B5563] mt-2">
          Personal recipes are stored privately inside your browser so they do
          not affect public recipes for other visitors. This page is always
          ad-free and excluded from search indexing.
        </p>
      </header>

      <div className="mb-6 bg-[#EDF5EC] border border-[#D7E6D5] rounded-xl p-4 flex items-start gap-3 text-sm text-[#1B5E20]">
        <ShieldCheck size={18} className="shrink-0 mt-0.5" aria-hidden="true" />
        <p>
          All personal submissions default to <strong>Draft (Private)</strong>{" "}
          status and never appear in the public catalog unless added through
          editorial review.
        </p>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white rounded-2xl border border-[#E5E0D5] p-6 sm:p-8 space-y-5 shadow-sm"
      >
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-[#1F2937] mb-1.5">
            Recipe Title *
          </label>
          <input
            {...register("title", { required: "Recipe title is required" })}
            id="title"
            type="text"
            placeholder="e.g., Grandma's Lauki Kofta"
            className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5E0D5] text-sm focus:border-[#2E7D32]"
          />
          {errors.title && <p className="text-xs text-[#B91C1C] mt-1">{errors.title.message}</p>}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="chef" className="block text-sm font-medium text-[#1F2937] mb-1.5">
              Cook / Author Name *
            </label>
            <input
              {...register("chef", { required: "Name is required" })}
              id="chef"
              type="text"
              placeholder="Your name"
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5E0D5] text-sm focus:border-[#2E7D32]"
            />
            {errors.chef && <p className="text-xs text-[#B91C1C] mt-1">{errors.chef.message}</p>}
          </div>

          <div>
            <label htmlFor="category" className="block text-sm font-medium text-[#1F2937] mb-1.5">
              Category *
            </label>
            <select
              {...register("category", { required: "Please choose a category" })}
              id="category"
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5E0D5] text-sm bg-white focus:border-[#2E7D32]"
            >
              <option value="">Select category</option>
              {categories.map((c) => (
                <option key={c.slug} value={c.name}>{c.name}</option>
              ))}
            </select>
            {errors.category && <p className="text-xs text-[#B91C1C] mt-1">{errors.category.message}</p>}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <label htmlFor="prepTime" className="block text-sm font-medium text-[#1F2937] mb-1.5">
              Prep (mins)
            </label>
            <input
              {...register("prepTime")}
              id="prepTime"
              type="number"
              min="1"
              defaultValue="15"
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5E0D5] text-sm focus:border-[#2E7D32]"
            />
          </div>
          <div>
            <label htmlFor="cookTime" className="block text-sm font-medium text-[#1F2937] mb-1.5">
              Cook (mins)
            </label>
            <input
              {...register("cookTime")}
              id="cookTime"
              type="number"
              min="0"
              defaultValue="20"
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5E0D5] text-sm focus:border-[#2E7D32]"
            />
          </div>
          <div>
            <label htmlFor="difficulty" className="block text-sm font-medium text-[#1F2937] mb-1.5">
              Difficulty
            </label>
            <select
              {...register("difficulty")}
              id="difficulty"
              defaultValue="Easy"
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5E0D5] text-sm bg-white focus:border-[#2E7D32]"
            >
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="image" className="block text-sm font-medium text-[#1F2937] mb-1.5">
            Image URL (optional)
          </label>
          <input
            {...register("image")}
            id="image"
            type="url"
            placeholder="https://example.com/your-dish.jpg"
            className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5E0D5] text-sm focus:border-[#2E7D32]"
          />
        </div>

        <div>
          <label htmlFor="des" className="block text-sm font-medium text-[#1F2937] mb-1.5">
            Short Description *
          </label>
          <textarea
            {...register("des", { required: "Description is required" })}
            id="des"
            rows="3"
            placeholder="Describe the dish, taste and when you like to serve it..."
            className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5E0D5] text-sm focus:border-[#2E7D32]"
          />
          {errors.des && <p className="text-xs text-[#B91C1C] mt-1">{errors.des.message}</p>}
        </div>

        <div>
          <label htmlFor="ing" className="block text-sm font-medium text-[#1F2937] mb-1.5">
            Ingredients (comma separated) *
          </label>
          <textarea
            {...register("ing", { required: "Ingredients are required" })}
            id="ing"
            rows="3"
            placeholder="200g paneer, 2 tomatoes, 1 tsp cumin seeds..."
            className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5E0D5] text-sm focus:border-[#2E7D32]"
          />
          {errors.ing && <p className="text-xs text-[#B91C1C] mt-1">{errors.ing.message}</p>}
        </div>

        <div>
          <label htmlFor="ins" className="block text-sm font-medium text-[#1F2937] mb-1.5">
            Instructions (comma separated) *
          </label>
          <textarea
            {...register("ins", { required: "Instructions are required" })}
            id="ins"
            rows="4"
            placeholder="Heat oil, crackle cumin seeds, add chopped tomatoes..."
            className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5E0D5] text-sm focus:border-[#2E7D32]"
          />
          {errors.ins && <p className="text-xs text-[#B91C1C] mt-1">{errors.ins.message}</p>}
        </div>

        <button
          type="submit"
          className="w-full py-3 rounded-lg bg-[#2E7D32] hover:bg-[#1B5E20] text-white font-semibold text-sm transition-colors shadow-sm"
        >
          Save Personal Recipe
        </button>
      </form>
    </div>
  );
};

export default Create;
