import React, { useState } from 'react';

interface FAQItem {
  question: string;
  answer?: string;
}

const FAQ: React.FC = () => {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const faqItems: FAQItem[] = [
    { question: "What exactly is Cacu?" },
    { question: "Do I need to be an accountant to use Cacu?" },
    { question: "What can I do with Cacu?" },
    { question: "Can I use Cacu on my phone?" },
    { question: "Does Cacu give out loans?" },
    { question: "Is Cacu free?" },
    { question: "Is my business data safe with Cacu?" }
  ];

  const toggleItem = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  return (
    <section className="flex w-full max-w-[1180px] flex-col mt-[140px] max-md:max-w-full max-md:mt-10">
      <h2 className="text-[#5C40FF] text-6xl font-extrabold leading-[72px] max-md:max-w-full max-md:text-[40px]">
        Frequently Asked Questions
      </h2>
      <p className="text-black text-2xl font-normal leading-8 mt-4 max-md:max-w-full">
        Find answers to common questions about CACUS' services, features and setup
      </p>
      <div className="self-stretch mt-[65px] max-md:max-w-full max-md:mt-10">
        <div className="gap-5 flex max-md:flex-col max-md:items-stretch">
          <div className="w-6/12 max-md:w-full max-md:ml-0">
            <div className="grow max-md:max-w-full max-md:mt-10">
              {faqItems.slice(0, 4).map((item, index) => (
                <div key={index} className={`border w-full overflow-hidden rounded-[10px] border-solid border-[#7F7F7F] max-md:max-w-full ${index > 0 ? 'mt-[27px]' : ''}`}>
                  <button
                    onClick={() => toggleItem(index)}
                    className="justify-between items-center flex min-h-[70px] w-full gap-[40px_100px] overflow-hidden flex-wrap bg-[#F2F2F2] px-4 py-[15px] rounded-[10px_10px_0_0] max-md:max-w-full hover:bg-[#E8E8E8] transition-colors"
                  >
                    <span className="text-[#090619] text-center text-base font-normal leading-none self-stretch my-auto">
                      {item.question}
                    </span>
                    <div className="rotate-[-5.551115123125783e-17rad] self-stretch flex min-h-10 items-center justify-center w-10 my-auto p-2 rounded-[10px]">
                      <div className="self-stretch flex min-h-6 w-6 items-center gap-2.5 my-auto">
                        <div className="self-stretch flex min-h-6 w-6 my-auto">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12 6V18M6 12H18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </div>
                      </div>
                    </div>
                  </button>
                  <div className={`${openItems.includes(index) ? 'flex shrink-0 h-2.5' : 'flex shrink-0 h-2.5'} gap-2.5 bg-[#F2F2F2] -mt-2.5 rounded-[0_0_10px_10px] max-md:max-w-full`} />
                </div>
              ))}
            </div>
          </div>
          <div className="w-6/12 ml-5 max-md:w-full max-md:ml-0">
            <div className="max-md:max-w-full max-md:mt-10">
              {faqItems.slice(4).map((item, index) => (
                <div key={index + 4} className={`border w-full overflow-hidden rounded-[10px] border-solid border-[#7F7F7F] max-md:max-w-full ${index > 0 ? 'mt-[27px]' : ''}`}>
                  <button
                    onClick={() => toggleItem(index + 4)}
                    className="justify-between items-center flex min-h-[70px] w-full gap-[40px_100px] overflow-hidden flex-wrap bg-[#F2F2F2] pt-[15px] pb-[5px] px-4 rounded-[10px_10px_0_0] max-md:max-w-full hover:bg-[#E8E8E8] transition-colors"
                  >
                    <span className="text-[#090619] text-center text-base font-normal leading-none self-stretch my-auto">
                      {item.question}
                    </span>
                    <div className="rotate-[-5.551115123125783e-17rad] self-stretch flex min-h-10 items-center justify-center w-10 my-auto p-2 rounded-[10px]">
                      <div className="self-stretch flex min-h-6 w-6 items-center gap-2.5 my-auto">
                        <div className="self-stretch flex min-h-6 w-6 my-auto">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12 6V18M6 12H18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </div>
                      </div>
                    </div>
                  </button>
                  <div className={`${openItems.includes(index + 4) ? 'flex shrink-0 h-0' : 'flex shrink-0 h-0'} gap-2.5 bg-[#F2F2F2] rounded-[0_0_10px_10px] max-md:max-w-full`} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
