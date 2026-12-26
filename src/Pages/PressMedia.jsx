import React from "react";

const PressMedia = () => (
  <section className="max-w-4xl mx-auto px-6 py-16 min-h-[60vh]">
    <div className="flex items-center gap-3 mb-4">
      <div className="h-px w-10 bg-gradient-to-r from-transparent to-[#C4A44E]"></div>
      <span className="text-[#C4A44E] text-xs tracking-[0.3em] uppercase">News</span>
    </div>
    <h1
      className="text-4xl font-bold mb-6 text-[#E8D9C4]"
      style={{ fontFamily: "'Playfair Display', serif" }}
    >
      Press & <span className="bg-gradient-to-r from-[#C4A44E] to-[#785D32] bg-clip-text text-transparent">Media</span>
    </h1>
    <p className="mb-4 text-lg text-[#E8D9C4]/60 leading-relaxed">
      Find our official news, press releases, and media assets here. For all media inquiries, please contact us directly.
    </p>
    <p className="text-lg text-[#E8D9C4]/60">
      Email: <a href="mailto:press@yourdomain.com" className="text-[#C4A44E] hover:text-[#E8D9C4] underline underline-offset-4 decoration-[#785D32]/50 transition-colors duration-300">press@yourdomain.com</a>
    </p>
  </section>
);

export default PressMedia;