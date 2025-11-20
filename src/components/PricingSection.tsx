// PricingSection.tsx
import React from "react";
import { FaCheckCircle } from "react-icons/fa";

const PricingSection: React.FC = () => {
  return (
    <section className="w-full bg-[#F2F2F2] py-20 px-6 flex justify-center">
      <div className="w-full max-w-[1200px]">
        <h2 className="text-[#101010] text-5xl md:text-6xl font-extrabold text-center">
          Choose a plan that fits your business
        </h2>
        <p className="text-[#4A4A4A] text-lg md:text-xl text-center mt-3">
          Start free and unlock advanced tools as you grow.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-16">
          {/* Basic Plan (reduced height) */}
          <PricingCard
            title="Basic Plan"
            price="₦0"
            per="per month"
            buttonColor="bg-[#D9D9D9] text-[#333]"
            features={[
              "Business overview dashboard",
              "Create invoices, receipts & record transactions",
              "Inventory tracking & stock alerts",
              "Sales & expense reports (view only)",
              "Unlimited customers",
              "Email support",
            ]}
            className="h-[480px]" /* <- reduced height */
          />

          {/* Scale Plan (normal) */}
          <PricingCard
            title="Scale Plan"
            price="₦12000"
            per="per month"
            buttonColor="bg-[#5C40FF] text-white"
            features={[
              "Real-time business intelligence dashboard",
              "Automated reconciliation & bulk upload",
              "Multi-warehouse inventory & valuation reports",
              "Custom & scheduled report exports",
              "CRM tools & customer credit history",
              "Predictive analytics & trend forecasting",
              "Full HR suite (Payroll, Leave, Staff management)",
              "Integrated credit management & lender access",
              "Advanced integrations (Tax, Payment gateways)",
              "Phone, Email & Chat support",
            ]}
          />

          {/* Grow Plan (reduced height) */}
          <PricingCard
            title="Grow Plan"
            price="₦5000"
            per="per month"
            buttonColor="bg-[#D9D9D9] text-[#333]"
            features={[
              "Advanced analytics dashboard",
              "Full transaction & expense tracking",
              "Downloadable reports",
              "Customer insights",
              "Sales & performance analytics",
              "Credit eligibility dashboard",
              "Basic integrations (Bank, POS)",
              "Email & chat support",
            ]}
            className="h-[580px]" /* <- reduced height */
          />
        </div>
      </div>
    </section>
  );
};

type PricingCardProps = {
  title: string;
  price: string;
  per: string;
  buttonColor: string;
  features: string[];
  highlight?: boolean;
  className?: string; // <-- added
};

const PricingCard: React.FC<PricingCardProps> = ({
  title,
  price,
  per,
  buttonColor,
  features,
  highlight,
  className = "",
}) => {
  return (
    <div
      className={`rounded-2xl shadow-md bg-white p-8 flex flex-col ${className}`}
    >
      <h3 className="text-[#101010] text-xl font-semibold">{title}</h3>

      <div className="mt-3 flex items-end gap-1">
        <span className="text-4xl font-extrabold text-[#101010]">{price}</span>
        <span className="text-[#545454] text-lg">{per}</span>
      </div>

      <button
        className={`w-full mt-6 py-3 rounded-lg font-semibold ${buttonColor}`}
      >
        Get Started
      </button>

      <hr className="my-6 border-[#DCDCDC]" />

      <h4 className="font-bold text-[#101010]">FEATURES</h4>

      {highlight && (
        <p className="text-sm text-[#6A6A6A] mt-1">
          Includes everything in Grow, plus:
        </p>
      )}

      <ul className="mt-4 space-y-3 overflow-auto">
        {features.map((feature, idx) => (
          <li key={idx} className="flex items-start gap-3 text-[#1A1A1A]">
            <FaCheckCircle className="text-[#5C40FF] mt-1" />
            <span className="text-sm">{feature}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PricingSection;
