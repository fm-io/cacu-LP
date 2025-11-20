
import React from "react";

// IMPORT IMAGES
import analytics from "../assets/features/ANALYTICS.png";
import invoice from "../assets/features/invoice.png";
import payroll from "../assets/features/payroll.png";
import book from "../assets/features/book.png";
import txsales from "../assets/features/txsales.png";
import credit from "../assets/features/credit.png";
import customer from "../assets/features/cust.png";
import manageinventories from "../assets/features/inebt.png";

const Features: React.FC = () => {
  const features = [
    { title: "Bookkeeping", icon: book, bg: "#E2F3FF" },
    { title: "Payroll & HR", icon: payroll, bg: "#FFE6E6" },
    { title: "Invoice/Receipt", icon: invoice, bg: "#FFDABF" },
    { title: "Analytics", icon: analytics, bg:"" },
    { title: "Transaction & Sales", icon: txsales, bg: "#FFE6E6" },
    { title: "Credit & Marketplace", icon: credit, bg: "#BFEDC5" },
    { title: "Customers", icon: customer, bg: "#FFE6E6" },
    { title: "Manage Inventory", icon: manageinventories, bg: "#BFEDC5" },
  ];

  return (
    <div className="overflow-hidden w-full bg-[#F2F2F2] py-8">
      {/* SLIDER */}
      <div className="flex animate-slideSlow whitespace-nowrap">

        {[...features, ...features].map((feature, index) => (
          <div
            key={index}
            className="mx-3 inline-flex items-center gap-3 border min-h-[60px] px-6 py-[14px]
                       rounded-[12px] border-[#D5D5D5] bg-[#F2F2F2] shadow-sm transition-all duration-300"
          >
            {/* ICON BOX */}
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: feature.bg }}
            >
              <img
                src={feature.icon}
                alt={feature.title}
                className="w-[20px] h-[20px] object-contain"
              />
            </div>

            {/* TEXT */}
            <span className="text-[#383838] text-base font-medium whitespace-nowrap">
              {feature.title}
            </span>
          </div>
        ))}

      </div>
    </div>



  );
};

export default Features;
