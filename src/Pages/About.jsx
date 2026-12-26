import React from 'react';

export default function About() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#020618] min-h-screen">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Left Text Content */}
        <div>
          {/* Decorative line */}
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#C4A44E]"></div>
            <span className="text-[#C4A44E] text-xs tracking-[0.3em] uppercase">Our Story</span>
          </div>

          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            <span className="text-[#E8D9C4]">About </span>
            <span className="bg-gradient-to-r from-[#C4A44E] via-[#E8D9C4] to-[#785D32] bg-clip-text text-transparent">Foodie</span>
          </h1>

          <p className="text-lg text-[#E8D9C4]/70 mb-6 leading-relaxed">
            Welcome to <span className="font-semibold text-[#C4A44E]">Foodie</span> — your go-to platform for a world of delicious recipes. Whether you're a seasoned chef or just starting your culinary journey, Foodie is designed to inspire and simplify your cooking experience. We believe that great food brings people together, and our mission is to make creating and sharing meals a joyful experience for everyone.
          </p>

          <div className="bg-[#0C1445]/50 border border-[#785D32]/20 p-6 rounded-xl shadow-inner mb-6 backdrop-blur-sm">
            <h2
              className="text-xl font-semibold text-[#C4A44E] mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              What You Can Do
            </h2>
            <ul className="list-none space-y-4 text-[#E8D9C4]/70">
              <li className="flex items-start gap-3">
                <span className="text-[#C4A44E] mt-1">✦</span>
                <span>
                  <strong className="text-[#E8D9C4]">Create Recipes:</strong> Easily upload your favorite dishes, complete with high-quality images, detailed ingredients, and simple, step-by-step instructions.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#C4A44E] mt-1">✦</span>
                <span>
                  <strong className="text-[#E8D9C4]">Explore Recipes:</strong> Dive into a diverse and growing collection of recipes shared by a global community of food lovers.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#C4A44E] mt-1">✦</span>
                <span>
                  <strong className="text-[#E8D9C4]">Manage Your Creations:</strong> With our new features, you can now <strong className="text-[#C4A44E]">Update</strong> and <strong className="text-[#3E160C] bg-[#E8D9C4]/10 px-1 rounded">Delete</strong> your recipes anytime, giving you full control over your culinary contributions.
                </span>
              </li>
            </ul>
          </div>

          <p className="text-lg text-[#E8D9C4]/50">
            Join our community today and start exploring, creating, and sharing. Your next favorite recipe is just a click away!
          </p>
        </div>

        {/* Right Image */}
        <div className="flex justify-center md:justify-end">
          <div className="relative">
            <div className="absolute -inset-3 bg-gradient-to-br from-[#C4A44E]/20 to-[#785D32]/20 rounded-3xl blur-xl"></div>
            <img
              src="about recipe.png"
              alt="A variety of fresh vegetables and herbs on a wooden cutting board"
              className="relative rounded-3xl shadow-2xl w-full max-w-lg border border-[#785D32]/20"
            />
          </div>
        </div>
      </div>
    </section>
  );
}