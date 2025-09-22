import reactLogo from "../assets/react.svg";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const MenuItems = [
    { key: 1, name: "Home", id: "home" },
    { key: 2, name: "About", id: "about" },
    { key: 3, name: "Projects", id: "projects" },
    { key: 4, name: "Events", id: "events" },
    { key: 5, name: "Join Us", id: "join" },
  ];

  const handleScrollToSection = (e, id) => {
    e.preventDefault();
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });
  };
  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 text-white ${
        scrollY > 50
          ? "bg-slate-900/95 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <img src={reactLogo} className="w-8 h-8 text-purple-400" />
            <span className="text-xl font-bold">DevAltairSix</span>
          </div>

          <div className="hidden md:flex space-x-8">
            {MenuItems.map((item) => {
              return (
                <a
                  href="#"
                  key={item.key}
                  onClick={(e) =>
                    handleScrollToSection(e, item.id)
                  }
                  className="hover:text-purple-400 transition-colors"
                >
                  {item.name}
                </a>
              );
            })}
          </div>
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-4">
            <a
              href="#home"
              className="block hover:text-purple-400 transition-colors"
            >
              Home
            </a>
            <a
              href="#about"
              className="block hover:text-purple-400 transition-colors"
            >
              About
            </a>
            <a
              href="#projects"
              className="block hover:text-purple-400 transition-colors"
            >
              Projects
            </a>
            <a
              href="#events"
              className="block hover:text-purple-400 transition-colors"
            >
              Events
            </a>
            <a
              href="#berak"
              className="block hover:text-purple-400 transition-colors"
            >
              Join Us
            </a>
          </div>
        )}
      </div>
    </nav>
  );
};
