import React from 'react';

import { FiArrowRight, FiDownload } from "react-icons/fi";
import SlideShow from './SlideShow';

const Hero: React.FC = () => {
  return (
    <section className="flex flex-col items-center text-center">

      {/* USER COUNT BADGE */}
      <div className="items-center flex gap-2.5 text-base text-white font-normal text-center bg-[#171040] mt-40 p-2.5 rounded-[130px] max-md:mt-10">

        <img
          src="https://api.builder.io/api/v1/image/assets/42fc62c36cb143f78e270f0e20d5116b/a86e74f9a969b4abf2506a364ff47ac295133f46?placeholderIfAbsent=true"
          className="aspect-[3.73] object-contain w-[153px] shrink-0 my-auto"
          alt="User avatars"
        />

        <div className="flex items-center gap-2.5 justify-center w-[139px] py-2.5">
          <span className="text-white text-base leading-6 w-[139px]">
            Over 200 Users
          </span>
        </div>

      </div>

      {/* MAIN HERO SECTION */}
      <div className="flex w-full max-w-[984px] mx-auto items-center justify-center mt-[50px]">

        {/* ANIMATED ARROW */}
        <img
          src="https://api.builder.io/api/v1/image/assets/42fc62c36cb143f78e270f0e20d5116b/8ec20b47d79b2aac42337d87201d222d19e904b9?placeholderIfAbsent=true"
          className="aspect-[0.93] object-contain w-[45px] h-[45px] shrink-0 mt-[59px] mr-4 rounded-[5px] max-md:mt-10 animate-arrow"
          alt="Arrow"
        />

        {/* TEXT BLOCK */}
        <div className="text-center">

          <h1 className="text-[#5C40FF] text-6xl font-extrabold leading-[72px] max-md:text-[40px] max-md:leading-[50px]">
            Simplified & Easy Bookkeeping <br />
            For Small Businesses
          </h1>

          <p className="text-[#242424] text-xl font-normal leading-8 mt-3 max-w-[990px] mx-auto">
            Manage your finances, track inventory, access credit and grow your business 
            with ease — all in one place
          </p>

          {/* BUTTONS */}
          <div className="flex justify-center gap-6 mt-6">

            {/* GET STARTED BTN */}
            <button
              className="
                group flex items-center gap-3 bg-[#5C40FF] text-white
                px-10 py-4 rounded-[20px] text-lg font-medium
                transition-all duration-300
                hover:bg-[#03006A]
              "
            >
              Get Started
              <FiArrowRight
                className="
                  text-white text-xl 
                  group-hover:scale-125 
                  transition-transform duration-300
                "
              />
            </button>

            {/* DOWNLOAD APP BTN */}
            <button
              className="
                group flex items-center gap-3 border-2 border-[#5C40FF]
                text-[#5C40FF] bg-white
                px-10 py-4 rounded-[20px] text-lg font-medium
                transition-all duration-300
                hover:bg-[#03006A] hover:text-white hover:border-[#03006A]
              "
            >
              Download App
              <FiDownload
                className="
                  text-[#5C40FF] text-xl 
                  group-hover:text-white
                  group-hover:scale-125 
                  transition-transform duration-300
                "
              />
            </button>

          </div>
        </div>

      </div>

      {/* SLIDESHOW */}
      <SlideShow />

    </section>
  );
};

export default Hero;
