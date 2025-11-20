
import React, { useState, useRef } from "react";
import { IoAdd, IoClose } from "react-icons/io5";
import PricingSection from "./PricingSection";

const FAQ: React.FC = () => {
  const [open, setOpen] = useState<number | null>(null);

  const toggle = (i: number) => {
    setOpen(open === i ? null : i);
  };

  const faqs = [
    { q: "What exactly is Cacu?", a: "Cacu is a modern financial management tool designed to simplify bookkeeping, track income and expenses, and provide clear financial insights for individuals and small businesses." },
    { q: "Do I need to be an accountant to use Cacu?", a: "No, you don’t need to be an accountant! Cacu is built for simplicity — anyone can easily manage their finances, invoices, and reports without prior accounting experience." },
    { q: "What can I do with Cacu?", a: "With Cacu, you can track your business income and expenses, create professional invoices, manage budgets, and view financial summaries to make smarter business decisions." },
    { q: "Can I use Cacu on my phone?", a: "Yes! Cacu works seamlessly on mobile devices, so you can manage your finances anywhere, anytime — from your phone, tablet, or computer." },

    { q: "Does Cacu give out loans?", a: "No, Cacu does not give out loans. It’s a financial management platform that helps you stay on top of your business cash flow and performance — not a lending service." },
    { q: "Is Cacu free?", a: "Cacu offers a free basic plan with core features. You can also upgrade to a paid plan to unlock advanced tools like in-depth analytics, multi-user access, and priority support." },
    { q: "Is my business data safe with Cacu?", a: "Absolutely. Cacu uses bank-level encryption and secure cloud storage to keep your data safe. Your information is private, protected, and never shared without your consent." },
  ];

  // SPLIT — 4 LEFT, 3 RIGHT
  const leftFaqs = faqs.slice(0, 4);
  const rightFaqs = faqs.slice(4);

  return (
    <>
      {/* ---------------- FAQ SECTION ---------------- */}
      <section className="w-full bg-[#F2F2F2] py-24 px-6 flex justify-center">
        <div className="w-full max-w-[1200px]">

          {/* Title */}
          <h2 className="text-[#5C40FF] text-6xl font-extrabold leading-tight">
            Frequently Asked Questions
          </h2>

          <p className="text-[#000000] text-xl mt-4">
            Find answers to common questions about CACU'S services, features and setup
          </p>

          {/* FAQ GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-10 mt-12">

            {/* LEFT COLUMN (4) */}
            <div className="flex flex-col gap-6">
              {leftFaqs.map((item, i) => (
                <AccordionItem
                  key={i}
                  index={i}
                  open={open}
                  toggle={toggle}
                  question={item.q}
                  answer={item.a}
                />
              ))}
            </div>

            {/* RIGHT COLUMN (3) */}
            <div className="flex flex-col gap-6">
              {rightFaqs.map((item, i) => (
                <AccordionItem
                  key={i + 4}
                  index={i + 4}
                  open={open}
                  toggle={toggle}
                  question={item.q}
                  answer={item.a}
                />
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* --------- PRICING SECTION BELOW FAQ ----------- */}
      <PricingSection />
    </>
  );
};

const AccordionItem = ({
  index,
  open,
  toggle,
  question,
  answer,
}: {
  index: number;
  open: number | null;
  toggle: (i: number) => void;
  question: string;
  answer: string;
}) => {
  const contentRef = useRef<HTMLDivElement>(null);

  return (
    <div className="bg-[#F2F2F2] border border-[#D0D0D0] rounded-xl transition-all duration-300">
      {/* Question */}
      <button
        onClick={() => toggle(index)}
        className="w-full flex justify-between items-center p-5 text-left"
      >
        <span className="text-lg font-medium text-[#1A1A1A]">{question}</span>

        <span className="text-2xl text-[#3D3D3D] transition-transform duration-300">
          {open === index ? <IoClose /> : <IoAdd />}
        </span>
      </button>

      {/* Answer */}
      <div
        ref={contentRef}
        className="overflow-hidden transition-all duration-500 ease-in-out"
        style={{
          maxHeight: open === index ? contentRef.current?.scrollHeight : 0,
          opacity: open === index ? 1 : 0,
        }}
      >
        <div className="px-5 pb-5 text-[#4A4A4A] text-base leading-relaxed">
          {answer}
        </div>
      </div>
    </div>

  );
};

export default FAQ;
