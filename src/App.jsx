import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Mainroutes from "./routes/Mainroutes";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

const App = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F3] text-[#1F2937]">
      <ScrollToTop />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-[#2E7D32] focus:text-white focus:px-4 focus:py-2 focus:rounded-lg"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" className="flex-1 pt-16">
        <Mainroutes />
      </main>
      <Footer />
    </div>
  );
};

export default App;
