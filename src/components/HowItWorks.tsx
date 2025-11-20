import React from "react";
import card1 from "../assets/card1.png";
import card2 from "../assets/card2.png";
import card3 from "../assets/card3.png";

export default function HowItWorks() {
  return (
<section className="w-full py-40 px-4 bg-[#F2F2F2]">

  {/* Bigger, wider, higher white container */}
  <div className="max-w-[95%] md:max-w-[70%] mx-auto bg-white rounded-3xl p-20 md:p-23 border border-[#E5E7F5] -mt-20">

    {/* How it Works pill */}
    <div className="w-full flex justify-center mb-10">
      <div className="px-7 py-3 rounded-full bg-[#E9ECFF] border border-[#D6DBFF] text-[#242424] text-sm font-medium shadow-sm">
        How it Works
      </div>
    </div>

    {/* Heading */}
    <div className="max-w-4xl mx-auto text-center mb-24">
      <h2 className="text-5xl md:text-7xl font-bold text-black leading-tight">
        Get Up And <span className="text-[#5C40FF]">Running</span> In Minutes
      </h2>
    </div>

    {/* 3 steps raised upward */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-16 items-start -mt-14">

      {/* Step 1 */}
      <div className="flex flex-col items-center text-center">
        <img
          src={card1}
          alt="Step One"
          className="w-full rounded-3xl object-contain cursor-pointer"
        />
      </div>

      {/* Step 2 */}
      <div className="flex flex-col items-center text-center">
        <img
          src={card2}
          alt="Step Two"
          className="w-full rounded-3xl object-contain cursor-pointer"
        />
      </div>

      {/* Step 3 */}
      <div className="flex flex-col items-center text-center">
        <img
          src={card3}
          alt="Step Three"
          className="w-full rounded-3xl object-contain cursor-pointer"
        />
      </div>

    </div>
  </div>
</section>

  );
}
