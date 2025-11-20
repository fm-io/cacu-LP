
import React from "react";
import bookkeeping from "../assets/bbook.png";
import analytics from "../assets/analyt.png";
import inventories from "../assets/cv.png";
import invoicing from "../assets/inv.png";
import creditmarketplace from "../assets/market.png";
import payroll from "../assets/payrol.png";
import reports from "../assets/reports.png";
import transactionsales from "../assets/txsales.png";
import WhyChooseUs from "./WhyChooseUs";

const BusinessTools: React.FC = () => {
  const tools = [
    {
      name: "Bookkeeping",
      icon: <img src={bookkeeping} alt="Bookkeeping" className="w-[60px]" />,
      anim: "pulse-zoom",
      pos: "left-[33%] top-[15%]",
    },
    {
      name: "Reports",
      icon: <img src={reports} alt="Reports" className="w-[60px]" />,
      anim: "float-up-down",
      pos: "left-[20%] -translate-x-1/2 top-[6%]",//
    },
    {
      name: "Analytics",
      icon: <img src={analytics} alt="Analytics" className="w-[70px]" />,
      anim: "pulse-zoom",
      pos: "right-[33%] top-[15%]",
    },
    {
      name: "Invoicing & Receipts",
      icon: <img src={invoicing} alt="Invoicing" className="w-[65px]" />,
      anim: "float-left-right",
      pos: "left-[26%] top-[40%]",
    },
    {
      name: "Transaction & Sales",
      icon: <img src={transactionsales} alt="Sales" className="w-[60px]" />,
      anim: "float-left-right",
      pos: "right-[26%] top-[40%]",
    },
    {
      name: "Credit Marketplace",
      icon: <img src={creditmarketplace} alt="Credit Marketplace" className="w-[60px]" />,
      anim: "float-up-down",
      pos: "left-[30%] bottom-[22%]",
    },
    {
      name: "Payroll & HR",
      icon: <img src={payroll} alt="Payroll" className="w-[70px]" />,
      anim: "pulse-zoom",
      pos: "left-[20%] -translate-x-1/2 bottom-[13%]",//
    },
    {
      name: "Inventories",
      icon: <img src={inventories} alt="Inventories" className="w-[70px]" />,
      anim: "float-up-down",
      pos: "right-[30%] bottom-[22%]",
    },
  ];

  return (
    <>
      <section className="relative w-full min-h-[1100px] bg-[#EEF3FF] flex flex-col items-center px-4 pt-20 overflow-hidden mt-20">
        
        {tools.map((t) => (
          <div
            key={t.name}
            className={`absolute ${t.pos} hidden md:block text-center z-10 ${t.anim}`}
          >
            <div
              className="bg-white shadow-[15px_18px_50px_rgba(168,168,168,0.12)] w-[100px] h-[100px] rounded-[28px] flex items-center justify-center mx-auto"
            >
              {t.icon}
            </div>
            <p className="text-[#242424] text-sm mt-3">{t.name}</p>
          </div>
        ))}

        <div className="z-20 w-full max-w-[900px] text-center mt-[160px] md:mt-[330px] px-9">
          <h2 className="text-[#242424] text-3xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
            Everything Your <br /> <span className="text-[#5C40FF]">Business</span> Needs
          </h2>

          <p className="text-[#242424] text-base md:text-lg max-w-[680px] mx-auto mt-4">
            Powerful tools designed to save you time and help you make smarter business decisions.
          </p>
        </div>

        <div className="absolute left-1/2 -translate-x-1/2 bottom-[10%] md:bottom-[1%] z-20 hidden md:block">
          <button className="bg-[#5C40FF] hover:bg-[#03006A] transition-colors text-white w-72 md:w-80 py-3 md:py-4 rounded-lg text-base md:text-lg">
            Sign in
          </button>
        </div>

      </section>

      <WhyChooseUs />
    </>


  );
};

export default BusinessTools;
