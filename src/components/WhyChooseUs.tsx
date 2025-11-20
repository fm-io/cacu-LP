import React from "react";
import icon1 from "../assets/steponelogo.png";
import icon2 from "../assets/22.png";
import icon3 from "../assets/33.png";
import icon4 from "../assets/44.png";

export default function WhyChooseUs() {
  return (
    <section className="w-full bg-[#F2F2F2] py-24 px-4">

      {/* Heading */}
      <div className="max-w-4xl mx-auto text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-black">
          Why <span className="text-[#5C40FF]">Choose</span> CACU?
        </h2>
        <p className="text-gray-600 mt-3 text-lg">
          Built for business owners who want growth without sacrificing power.
        </p>
      </div>

      <div className="relative max-w-7xl mx-auto mt-60">

        {/* Background horizontal lines */}
        <div className="absolute w-[80%] inset-y-0 left-0 
        bg-[repeating-linear-gradient(to_bottom,rgba(200,200,200,0.15)_0,rgba(200,200,200,0.15)_1px,transparent_3px,transparent_100px)]
        pointer-events-none"></div>


        {/* All cards */}
        <div className="relative z-10 space-y-28">

          {/* STEP 1 */}
          <div className="relative w-fit mx-auto rotate-[-8deg] -translate-y-20">
            <div className="bg-white w-[330px] shadow-xl rounded-2xl p-7">
              <p className="font-bold text-xl mb-4">01</p>

              <div className="bg-[#E8E1FF] rounded-xl p-6 pt-10 pb-4 relative">
                
                {/* ICON */}
                <div className="absolute left-4 top-4 w-16 h-16 rounded-full flex items-center justify-center">
                  <img src={icon1} className="w-9 h-9 rounded-full" />
                </div>

                <div className="mt-20">
                  <h3 className="font-semibold text-lg">All-In-One Solution</h3>
                  <p className="text-gray-600 text-sm mt-2 leading-relaxed">
                    Stop juggling multiple apps. CACU brings all your business tools under one roof.
                  </p>
                </div>
              </div>
            </div>

            {/* Connector to Step 2 */}
            <div className="absolute left-full top-[60%] w-36 h-14 translate-x-2">
              <svg width="100%" height="100%">
                <path
                  d="M5 5 C 40 30, 80 30, 120 5"
                  stroke="#BEBEBE"
                  strokeWidth="2"
                  strokeDasharray="5 5"
                  fill="none"
                />
              </svg>
            </div>
          </div>


          {/* STEP 2 */}
          <div className="relative w-fit ml-auto mr-10 rotate-[8deg] -translate-y-24 -translate-x-6">
            <div className="bg-white w-[330px] shadow-xl rounded-2xl p-7">
              <p className="font-bold text-xl mb-4">02</p>

              <div className="bg-[#FFE3D0] rounded-xl p-6 pt-10 pb-4 relative shadow-sm">

                {/* ICON */}
                <div className="absolute left-4 top-4 w-16 h-16 rounded-full flex items-center justify-center">
                  <img src={icon2} className="w-9 h-9 rounded-full" />
                </div>

                <div className="mt-24 text-left">
                  <h3 className="font-semibold text-lg">Easy To Use</h3>
                  <p className="text-gray-600 text-sm mt-2 leading-relaxed">
                    No accounting degree needed. CACU makes your books simple and fast.
                  </p>
                </div>
              </div>
            </div>

            {/* Connector to Step 3 */}
            <div className="absolute right-full top-[60%] w-36 h-14 -translate-x-4">
              <svg width="100%" height="100%">
                <path
                  d="M120 5 C 80 30, 40 30, 5 5"
                  stroke="#BEBEBE"
                  strokeWidth="2"
                  strokeDasharray="5 5"
                  fill="none"
                />
              </svg>
            </div>
          </div>


          {/* STEP 3 */}
          <div className="relative w-fit mx-auto rotate-[15deg] -translate-y-16">
            <div className="bg-white w-[330px] shadow-xl rounded-2xl p-7">
              <p className="font-bold text-xl mb-4">03</p>

              <div className="bg-[#DFF6D1] rounded-xl p-6 pt-10 pb-4 relative shadow-sm">

                {/* ICON */}
                <div className="absolute left-4 top-4 w-16 h-16 rounded-full flex items-center justify-center">
                  <img src={icon3} className="w-9 h-9 rounded-full" />
                </div>

                <div className="mt-24 text-left">
                  <h3 className="font-semibold text-lg">Real-Time Insights</h3>
                  <p className="text-gray-600 text-sm mt-2 leading-relaxed">
                    Understand your numbers instantly with clean financial visibility.
                  </p>
                </div>

              </div>
            </div>

            {/* Connector to Step 4 */}
            <div className="absolute left-full top-[60%] w-36 h-14 translate-x-2">
              <svg width="100%" height="100%">
                <path
                  d="M5 5 C 40 30, 80 30, 120 5"
                  stroke="#BEBEBE"
                  strokeWidth="2"
                  strokeDasharray="5 5"
                  fill="none"
                />
              </svg>
            </div>
          </div>


          {/* STEP 4 */}
          <div className="relative w-fit ml-auto mr-14 rotate-[-8deg] -translate-y-20">
            <div className="bg-white w-[330px] shadow-xl rounded-2xl p-7">
              <p className="font-bold text-xl mb-4">04</p>

              <div className="bg-[#FFD9D9] rounded-xl p-6 pt-10 pb-4 relative shadow-sm">

                {/* ICON */}
                <div className="absolute left-4 top-4 w-16 h-16 rounded-full flex items-center justify-center">
                  <img src={icon4} className="w-9 h-9 rounded-full" />
                </div>

                <div className="mt-24 text-left">
                  <h3 className="font-semibold text-lg">Access to Credit</h3>
                  <p className="text-gray-600 text-sm mt-2 leading-relaxed">
                    Build financial credibility lenders can trust.
                  </p>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
