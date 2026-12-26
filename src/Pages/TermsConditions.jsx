
export default function TermsConditions() {
  return (
    <section className="flex flex-col md:flex-row items-center max-w-6xl mx-auto px-6 py-16 min-h-[70vh]">
      {/* Left Column */}
      <div className="md:w-1/2 mb-8 md:mb-0">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-px w-10 bg-gradient-to-r from-transparent to-[#C4A44E]"></div>
          <span className="text-[#C4A44E] text-xs tracking-[0.3em] uppercase">Legal</span>
        </div>
        <h1
          className="text-4xl font-bold mb-4 text-[#E8D9C4]"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Terms and <span className="bg-gradient-to-r from-[#C4A44E] to-[#785D32] bg-clip-text text-transparent">Conditions</span>
        </h1>
        <p className="text-[#E8D9C4]/60 mb-6 text-lg leading-relaxed">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>
        <button className="px-6 py-3 rounded-lg bg-gradient-to-r from-[#785D32] to-[#3E160C] text-[#E8D9C4] border border-[#785D32]/50 hover:from-[#C4A44E] hover:to-[#785D32] hover:text-[#050A30] hover:border-[#C4A44E] transition-all duration-500 font-semibold tracking-wide">
          Learn More
        </button>
      </div>

      {/* Right Column */}
      <div className="md:w-1/2 flex justify-center">
        <img
          src={"terms-and-conditions.png"}
          alt="Terms and Conditions Illustration"
          className="max-w-full h-auto rounded-2xl border border-[#785D32]/20"
        />
      </div>
    </section>
  );
}
