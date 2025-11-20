import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import maskShape from "../assets/Subtract.png";
import img1 from "../assets/Subtract.png";
import img2 from "../assets/110032.jpg";
import img3 from "../assets/8979.jpg";

const SlideShow = () => {
  const images = [img1, img2, img3];
  const [current, setCurrent] = useState(0);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % images.length);
  const prevSlide = () => setCurrent((prev) => (prev - 1 + images.length) % images.length);

  useEffect(() => {
    const interval = setInterval(nextSlide, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="relative overflow-hidden py-10"
      style={{
        width: "calc(100% + 200px)",
        marginLeft: "-10px",
      }}
    >

      {/* Slide */}
      <div
        className="w-full h-[600px] bg-cover bg-center transition-all duration-700"
        style={{
          backgroundImage: `url(${images[current]})`,
          WebkitMaskImage: `url(${maskShape})`,
          maskImage: `url(${maskShape})`,
          maskSize: "100% 100%",
          WebkitMaskSize: "100% 100%",
          maskRepeat: "no-repeat",
          WebkitMaskRepeat: "no-repeat",
        }}
      />

      {/* BIG BUTTON INSIDE THE CURVED BORDER */}
    <div className="absolute bottom-14 left-1/2 -translate-x-1/2 w-[40%]">
        <button className="w-full bg-[#03006A] text-white py-5 rounded-2xl text-xl font-semibold shadow-xl transition">
            Get Started
        </button>
    </div>


      {/* Left Arrow */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/70 text-white p-3 rounded-full shadow-xl"
      >
        <ChevronLeft size={28} />
      </button>

      {/* Right Arrow */}
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/70 text-white p-3 rounded-full shadow-xl"
      >
        <ChevronRight size={28} />
      </button>

    </div>
  );
};

export default SlideShow;
