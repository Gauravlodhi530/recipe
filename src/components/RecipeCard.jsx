import React from "react";
import { Link } from "react-router-dom";

const RecipeCard = ({ recipe }) => {
  const { id, chef, image, title, des, cat } = recipe;

  return (
    <Link
      to={`/recipe/detail/${id}`}
      className="group w-full sm:w-[300px] bg-[#0C1445]/60 rounded-xl overflow-hidden border border-[#785D32]/20 hover:border-[#C4A44E]/50 transition-all duration-500 hover:shadow-[0_8px_30px_rgba(120,93,50,0.2)] hover:-translate-y-1"
    >
      {/* Image with Hover Zoom */}
      <div className="relative overflow-hidden h-48">
        <img
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          src={image}
          alt={title}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050A30]/60 to-transparent"></div>
        {/* Category Badge */}
        <span className="absolute top-3 left-3 bg-gradient-to-r from-[#785D32] to-[#3E160C] text-[#E8D9C4] text-xs px-3 py-1 rounded-full shadow-lg border border-[#785D32]/30">
          {recipe.cat}
        </span>
      </div>

      {/* Content */}
      <div className="p-4">
        <h1
          className="text-lg font-bold text-[#E8D9C4] mb-1 line-clamp-1"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          {title}
        </h1>
        <small className="text-sm text-[#C4A44E] font-medium">{chef}</small>

        <p className="mt-2 text-sm text-[#E8D9C4]/50 line-clamp-3">
          {des.length > 90 ? des.slice(0, 90) + "..." : des}
        </p>

        {/* Read More Link */}
        <div className="mt-3">
          <span className="text-[#C4A44E] text-sm font-semibold group-hover:text-[#E8D9C4] transition-colors duration-300 flex items-center gap-1">
            Read More 
            <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
          </span>
        </div>
      </div>
    </Link>
  );
};

export default RecipeCard;
