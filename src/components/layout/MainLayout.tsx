import { Outlet } from "react-router-dom";
import Navigation from "../layout/Navigation";
import SubFooter from "../layout/SubFooter";
import Footer from "../layout/Footer";
import { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa";

const MainLayout: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 300);
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="flex flex-col min-h-screen w-full relative">
      <Navigation />
      <main className="flex-grow bg-gray-50 text-center">
        <Outlet />
      </main>
      <SubFooter />
      <Footer />

      {/* Tombol Scroll to Top (sedikit lebih besar) */}
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 bg-[#E7C13C] text-white p-3 rounded-full shadow-md
                     hover:bg-yellow-500 transition-all duration-300
                     focus:outline-none focus:ring-0 active:outline-none
                     border-none hover:border-none focus:border-none active:border-none"
          aria-label="Scroll to top"
        >
          <FaArrowUp size={18} />
        </button>
      )}
    </div>
  );
};

export default MainLayout;