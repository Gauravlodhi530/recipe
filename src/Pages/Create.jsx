import { nanoid } from "nanoid/non-secure";
import React, { useContext } from "react";
import { useForm } from "react-hook-form";
import { recipecontext } from "../Context/Recipescontext";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";


const Create = () => {
  const navigate = useNavigate();
  const { data, setdata } = useContext(recipecontext);


  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();


  const SubmitHandler = (recipe) => {
    recipe.id = nanoid();


    const copydata = [...data, recipe];
    setdata(copydata);
    localStorage.setItem("data", JSON.stringify(copydata));


    toast.success("Recipe added successfully!");
    reset();
    navigate("/recipes");
  };


  return (
    <div className="w-full max-w-2xl mx-auto my-12 p-8 rounded-2xl shadow-2xl bg-[#0C1445]/80 text-[#E8D9C4] border border-[#785D32]/30 backdrop-blur-sm">
      {/* Decorative line */}
      <div className="flex items-center justify-center gap-3 mb-4">
        <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#C4A44E]"></div>
        <span className="text-[#C4A44E] text-xs tracking-[0.3em] uppercase">New Creation</span>
        <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#C4A44E]"></div>
      </div>

      <h1
        className="text-4xl font-extrabold text-center mb-8"
        style={{ fontFamily: "'Playfair Display', serif" }}
      >
        <span className="text-[#E8D9C4]">Create New </span>
        <span className="bg-gradient-to-r from-[#C4A44E] to-[#785D32] bg-clip-text text-transparent">Recipe</span>
      </h1>


      <form className="space-y-6" onSubmit={handleSubmit(SubmitHandler)}>
        {/* Image URL */}
        <div>
          <label htmlFor="image" className="block text-sm font-medium mb-2 text-[#E8D9C4]/70 tracking-wide uppercase">
            Image URL
          </label>
          <input
            {...register("image", { required: "Image URL is required" })}
            type="url"
            id="image"
            placeholder="Enter your image URL"
            className="w-full px-4 py-3 border border-[#785D32]/30 rounded-lg bg-[#050A30]/80 text-[#E8D9C4] placeholder-[#E8D9C4]/30 focus:outline-none focus:ring-2 focus:ring-[#C4A44E]/50 focus:border-[#C4A44E] transition-all duration-300"
          />
          {errors.image && <small className="text-[#3E160C] bg-[#E8D9C4]/10 px-2 py-0.5 rounded mt-1 inline-block text-xs">{errors.image.message}</small>}
        </div>


        {/* Title */}
        <div>
          <label htmlFor="title" className="block text-sm font-medium mb-2 text-[#E8D9C4]/70 tracking-wide uppercase">
            Recipe Title
          </label>
          <input
            {...register("title", { required: "Title is required" })}
            type="text"
            id="title"
            placeholder="Recipe Title"
            className="w-full px-4 py-3 border border-[#785D32]/30 rounded-lg bg-[#050A30]/80 text-[#E8D9C4] placeholder-[#E8D9C4]/30 focus:outline-none focus:ring-2 focus:ring-[#C4A44E]/50 focus:border-[#C4A44E] transition-all duration-300"
          />
          {errors.title && <small className="text-[#3E160C] bg-[#E8D9C4]/10 px-2 py-0.5 rounded mt-1 inline-block text-xs">{errors.title.message}</small>}
        </div>


        {/* Chef */}
        <div>
          <label htmlFor="chef" className="block text-sm font-medium mb-2 text-[#E8D9C4]/70 tracking-wide uppercase">
            Chef Name
          </label>
          <input
            {...register("chef", { required: "Chef name is required" })}
            type="text"
            id="chef"
            placeholder="Chef Name"
            className="w-full px-4 py-3 border border-[#785D32]/30 rounded-lg bg-[#050A30]/80 text-[#E8D9C4] placeholder-[#E8D9C4]/30 focus:outline-none focus:ring-2 focus:ring-[#C4A44E]/50 focus:border-[#C4A44E] transition-all duration-300"
          />
          {errors.chef && <small className="text-[#3E160C] bg-[#E8D9C4]/10 px-2 py-0.5 rounded mt-1 inline-block text-xs">{errors.chef.message}</small>}
        </div>


        {/* Description */}
        <div>
          <label htmlFor="description" className="block text-sm font-medium mb-2 text-[#E8D9C4]/70 tracking-wide uppercase">
            Description
          </label>
          <textarea
            {...register("des", { required: "Description is required" })}
            id="description"
            placeholder="Enter your description"
            rows="4"
            className="w-full px-4 py-3 border border-[#785D32]/30 rounded-lg bg-[#050A30]/80 text-[#E8D9C4] placeholder-[#E8D9C4]/30 focus:outline-none focus:ring-2 focus:ring-[#C4A44E]/50 focus:border-[#C4A44E] transition-all duration-300"
          />
          {errors.des && <small className="text-[#3E160C] bg-[#E8D9C4]/10 px-2 py-0.5 rounded mt-1 inline-block text-xs">{errors.des.message}</small>}
        </div>


        {/* Ingredients */}
        <div>
          <label htmlFor="ingredients" className="block text-sm font-medium mb-2 text-[#E8D9C4]/70 tracking-wide uppercase">
            Ingredients
          </label>
          <textarea
            {...register("ing", { required: "Ingredients are required" })}
            id="ingredients"
            placeholder="Write ingredients separated by commas"
            rows="3"
            className="w-full px-4 py-3 border border-[#785D32]/30 rounded-lg bg-[#050A30]/80 text-[#E8D9C4] placeholder-[#E8D9C4]/30 focus:outline-none focus:ring-2 focus:ring-[#C4A44E]/50 focus:border-[#C4A44E] transition-all duration-300"
          />
          {errors.ing && <small className="text-[#3E160C] bg-[#E8D9C4]/10 px-2 py-0.5 rounded mt-1 inline-block text-xs">{errors.ing.message}</small>}
        </div>


        {/* Instructions */}
        <div>
          <label htmlFor="instructions" className="block text-sm font-medium mb-2 text-[#E8D9C4]/70 tracking-wide uppercase">
            Instructions
          </label>
          <textarea
            {...register("ins", { required: "Instructions are required" })}
            id="instructions"
            placeholder="Write instructions separated by commas"
            rows="4"
            className="w-full px-4 py-3 border border-[#785D32]/30 rounded-lg bg-[#050A30]/80 text-[#E8D9C4] placeholder-[#E8D9C4]/30 focus:outline-none focus:ring-2 focus:ring-[#C4A44E]/50 focus:border-[#C4A44E] transition-all duration-300"
          />
          {errors.ins && <small className="text-[#3E160C] bg-[#E8D9C4]/10 px-2 py-0.5 rounded mt-1 inline-block text-xs">{errors.ins.message}</small>}
        </div>


        {/* Category */}
        <div>
          <label htmlFor="category" className="block text-sm font-medium mb-2 text-[#E8D9C4]/70 tracking-wide uppercase">
            Category
          </label>
          <select
            {...register("cat", { required: "Please select a category" })}
            id="category"
            className="w-full px-4 py-3 border border-[#785D32]/30 rounded-lg bg-[#050A30]/80 text-[#E8D9C4] focus:outline-none focus:ring-2 focus:ring-[#C4A44E]/50 focus:border-[#C4A44E] transition-all duration-300"
          >
            <option value="">Select category</option>
            <option value="breakfast">Breakfast</option>
            <option value="lunch">Lunch</option>
            <option value="supper">Supper</option>
            <option value="dinner">Dinner</option>
          </select>
          {errors.cat && <small className="text-[#3E160C] bg-[#E8D9C4]/10 px-2 py-0.5 rounded mt-1 inline-block text-xs">{errors.cat.message}</small>}
        </div>


        {/* Submit Button */}
        <button
          type="submit"
          className="group relative w-full py-3.5 overflow-hidden rounded-lg font-bold tracking-widest uppercase transition-all duration-500 bg-gradient-to-r from-[#785D32] to-[#3E160C] text-[#E8D9C4] border border-[#785D32]/50 hover:border-[#C4A44E] hover:shadow-[0_0_30px_rgba(196,164,78,0.3)] hover:from-[#C4A44E] hover:to-[#785D32] hover:text-[#050A30]"
        >
          Save Recipe
        </button>
      </form>
    </div>
  );
};


export default Create;