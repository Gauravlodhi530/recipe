import { NavLink } from "react-router-dom";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  const linkClass = ({ isActive }) =>
    `relative pb-1 transition-all duration-300 hover:text-[#C4A44E] ${
      isActive
        ? "text-[#C4A44E] font-semibold after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-gradient-to-r after:from-[#C4A44E] after:to-[#785D32]"
        : "text-[#E8D9C4]"
    }`;

  const mobileLinkClass = ({ isActive }) =>
    `block py-2 px-3 rounded-lg transition-all duration-300 hover:bg-[#785D32]/20 hover:text-[#C4A44E] ${
      isActive
        ? "text-[#C4A44E] font-semibold bg-[#785D32]/10"
        : "text-[#E8D9C4]"
    }`;

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#050A30]/95 backdrop-blur-md shadow-[0_4px_30px_rgba(120,93,50,0.15)] border-b border-[#785D32]/20"
          : "bg-gradient-to-b from-[#050A30] to-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <NavLink to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#C4A44E] to-[#785D32] flex items-center justify-center shadow-lg shadow-[#785D32]/30 group-hover:shadow-[#C4A44E]/40 transition-shadow duration-300">
            <span className="text-[#050A30] font-bold text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>F</span>
          </div>
          <h1
            className="text-2xl font-bold tracking-wide bg-gradient-to-r from-[#C4A44E] via-[#E8D9C4] to-[#785D32] bg-clip-text text-transparent"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Foodie
          </h1>
        </NavLink>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 items-center text-sm tracking-wider uppercase">
          <NavLink to="/" className={linkClass}>Home</NavLink>
          <NavLink to="/recipes" className={linkClass}>Recipes</NavLink>
          <NavLink to="/about" className={linkClass}>About</NavLink>
          <NavLink
            to="/create-recipe"
            className={({ isActive }) =>
              `px-5 py-2.5 rounded-lg font-semibold text-sm tracking-wider uppercase transition-all duration-300 shadow-lg ${
                isActive
                  ? "bg-gradient-to-r from-[#C4A44E] to-[#785D32] text-[#050A30] shadow-[#C4A44E]/30"
                  : "bg-gradient-to-r from-[#785D32] to-[#3E160C] text-[#E8D9C4] hover:from-[#C4A44E] hover:to-[#785D32] hover:text-[#050A30] hover:shadow-[#C4A44E]/30"
              }`
            }
          >
            Create Recipe
          </NavLink>
        </div>

        {/* Mobile Hamburger Icon */}
        <div className="md:hidden">
          <button
            onClick={toggleMenu}
            className="text-[#C4A44E] hover:text-[#E8D9C4] transition-colors p-2"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ${
          isOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-6 pb-6 pt-2 bg-[#050A30]/95 backdrop-blur-md border-t border-[#785D32]/20 flex flex-col gap-2">
          <NavLink to="/" className={mobileLinkClass} onClick={toggleMenu}>
            Home
          </NavLink>
          <NavLink to="/recipes" className={mobileLinkClass} onClick={toggleMenu}>
            Recipes
          </NavLink>
          <NavLink to="/about" className={mobileLinkClass} onClick={toggleMenu}>
            About
          </NavLink>
          <NavLink
            to="/create-recipe"
            className={({ isActive }) =>
              `block text-center mt-2 px-4 py-2.5 rounded-lg font-semibold transition-all duration-300 ${
                isActive
                  ? "bg-gradient-to-r from-[#C4A44E] to-[#785D32] text-[#050A30]"
                  : "bg-gradient-to-r from-[#785D32] to-[#3E160C] text-[#E8D9C4] hover:from-[#C4A44E] hover:to-[#785D32]"
              }`
            }
            onClick={toggleMenu}
          >
            Create Recipe
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
