
import React, { useState, useEffect } from "react";
import { HiOutlineMenu, HiX } from "react-icons/hi"; // hamburger + close

const navLinks = ["Home", "About", "Features", "Pricing", "Shop"];

const Header: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [transparent, setTransparent] = useState(false);

  // Make navbar frosted transparent on scroll
  useEffect(() => {
    const handleScroll = () => {
      setTransparent(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
<header
  className={`
    fixed top-0 left-0 w-full z-50 transition-all duration-500
    ${transparent ? "bg-white/60 backdrop-blur-lg shadow-sm" : "bg-transparent"}
  `}
>

      <div className="flex items-center justify-between px-6 py-4 max-w-[1312px] mx-auto">

        {/* LOGO */}
        <img
          src="https://static.wixstatic.com/media/5f6d4a_18177f990584413e975e6ba25d2ba571~mv2.png/v1/fill/w_290,h_68,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/5f6d4a_18177f990584413e975e6ba25d2ba571~mv2.png"
          className="h-[48px] w-auto object-contain"
          alt="Cacu Logo"
        />

        {/* DESKTOP NAV */}
        <nav className="hidden md:flex items-center gap-2 bg-[#EFEAFF] px-6 py-2 rounded-[64px] backdrop-blur-md">
          {navLinks.map((link, index) => (
            <button
              key={index}
              className="px-6 py-3 rounded-[64px] text-[#5C40FF] hover:bg-white/40 transition"
            >
              {link}
            </button>
          ))}
        </nav>

        {/* Desktop Button */}
        <button className="hidden md:flex bg-[#5C40FF] text-white px-6 py-3 rounded-lg hover:bg-[#03006A] transition">
          Get Started
        </button>

        {/* Mobile Menu Icon */}
        <button
          className="md:hidden text-[#5C40FF]"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <HiX size={32} /> : <HiOutlineMenu size={32} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-white px-6 pb-6 mt-3 shadow-lg rounded-b-2xl">
          {navLinks.map((link, index) => (
            <button
              key={index}
              onClick={() => setMenuOpen(false)}
              className="w-full text-left px-4 py-3 rounded-xl mb-2 text-[#5C40FF] hover:bg-[#EFEAFF] transition"
            >
              {link}
            </button>
          ))}

          <button className="w-full bg-[#5C40FF] text-white px-4 py-3 rounded-xl mt-2">
            Get Started
          </button>
        </div>
      )}



    </header>
  );
};

export default Header;
