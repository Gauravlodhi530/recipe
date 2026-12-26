import { NavLink, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { Menu, X, Leaf, Bookmark } from "lucide-react";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/recipes", label: "Recipes" },
  { to: "/categories", label: "Categories" },
  { to: "/guides", label: "Cooking Guides" },
  { to: "/about", label: "About" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setIsOpen(false);

  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors px-1 py-1 border-b-2 ${
      isActive
        ? "text-[#2E7D32] border-[#2E7D32]"
        : "text-[#374151] border-transparent hover:text-[#2E7D32]"
    }`;

  const mobileLinkClass = ({ isActive }) =>
    `block py-2.5 px-3 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? "bg-[#EDF5EC] text-[#1B5E20]"
        : "text-[#374151] hover:bg-[#FAF8F3] hover:text-[#2E7D32]"
    }`;

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-200 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-[#E5E0D5] shadow-sm"
          : "bg-[#FAF8F3]/95 backdrop-blur-sm border-b border-[#E5E0D5]/70"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4"
      >
        {/* Brand */}
        <Link
          to="/"
          onClick={closeMenu}
          className="flex items-center gap-2.5 shrink-0"
        >
          <span className="w-9 h-9 rounded-full bg-[#2E7D32] text-white flex items-center justify-center shadow-sm">
            <Leaf size={18} strokeWidth={2.2} aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-none">
            <span
              className="text-xl font-bold text-[#1F2937] tracking-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Foodie
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#2E7D32]">
              Pure Veg Kitchen
            </span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-6">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={linkClass}
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <Link
            to="/my-recipes"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#374151] hover:text-[#2E7D32] px-2.5 py-2 rounded-lg hover:bg-[#EDF5EC] transition-colors"
          >
            <Bookmark size={16} aria-hidden="true" />
            <span>Saved</span>
          </Link>
          <Link
            to="/create-recipe"
            className="inline-flex items-center px-4 py-2 rounded-lg bg-[#2E7D32] hover:bg-[#1B5E20] text-white text-sm font-semibold transition-colors shadow-sm"
          >
            Submit Recipe
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls="mobile-nav-menu"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          className="lg:hidden p-2 rounded-lg text-[#1F2937] hover:bg-[#EDF5EC] transition-colors"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div
          id="mobile-nav-menu"
          className="lg:hidden bg-white border-t border-[#E5E0D5] px-4 py-4 shadow-lg"
        >
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={mobileLinkClass}
                onClick={closeMenu}
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink
              to="/my-recipes"
              className={mobileLinkClass}
              onClick={closeMenu}
            >
              Saved &amp; My Recipes
            </NavLink>
            <NavLink
              to="/contact"
              className={mobileLinkClass}
              onClick={closeMenu}
            >
              Contact
            </NavLink>
            <Link
              to="/create-recipe"
              onClick={closeMenu}
              className="mt-2 text-center px-4 py-2.5 rounded-lg bg-[#2E7D32] hover:bg-[#1B5E20] text-white text-sm font-semibold transition-colors"
            >
              Submit Recipe
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
