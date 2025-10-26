import React from 'react';

const Features: React.FC = () => {
  const features = [
    {
      icon: (
        <div className="justify-center items-center self-stretch flex min-h-6 gap-2.5 overflow-hidden w-6 bg-[#F1E9F5] my-auto pr-0.5 py-[5px] rounded-md">
          <div className="bg-[rgba(56,56,56,1)] self-stretch flex min-h-3.5 w-3.5 h-3.5 fill-[#383838] my-auto" />
        </div>
      ),
      title: 'Analytics',
      bgColor: 'bg-[#F1E9F5]'
    },
    {
      icon: <div className="self-stretch flex w-6 shrink-0 h-6 gap-2.5 bg-[#FFDABF] my-auto rounded-md" />,
      title: 'Invoice/Receipt',
      bgColor: 'bg-[#FFDABF]'
    },
    {
      icon: (
        <div className="justify-center items-center self-stretch flex min-h-6 gap-2.5 overflow-hidden w-6 h-6 bg-[#FFE6E6] my-auto px-0.5 rounded-md">
          <div className="self-stretch flex min-h-4 w-4 my-auto" />
        </div>
      ),
      title: 'Payroll & HR',
      bgColor: 'bg-[#FFE6E6]'
    },
    {
      icon: (
        <div className="bg-[rgba(226,243,255,1)] self-stretch flex min-h-6 items-center gap-2.5 overflow-hidden justify-center w-6 h-6 my-auto px-0.5 rounded-md">
          <div className="self-stretch flex min-h-4 w-4 my-auto" />
        </div>
      ),
      title: 'Bookkeeping',
      bgColor: 'bg-[rgba(226,243,255,1)]'
    },
    {
      icon: <div className="self-stretch flex w-6 shrink-0 h-6 gap-2.5 bg-[#FFE6E6] my-auto rounded-md" />,
      title: 'Transaction & Sales',
      bgColor: 'bg-[#FFE6E6]'
    },
    {
      icon: (
        <div className="justify-center items-center self-stretch flex min-h-6 gap-2.5 overflow-hidden w-6 h-6 bg-[#BFEDC5] my-auto px-0.5 rounded-md">
          <div className="self-stretch flex min-h-4 w-4 my-auto" />
        </div>
      ),
      title: 'Credit & Marketplace',
      bgColor: 'bg-[#BFEDC5]'
    },
    {
      icon: (
        <div className="justify-center items-center self-stretch flex min-h-6 gap-2.5 overflow-hidden w-6 h-6 bg-[#FFE6E6] my-auto px-0.5 rounded-md">
          <div className="self-stretch flex min-h-4 w-4 my-auto" />
        </div>
      ),
      title: 'Customers',
      bgColor: 'bg-[#FFE6E6]'
    },
    {
      icon: (
        <div className="justify-center items-center self-stretch flex min-h-6 gap-2.5 overflow-hidden w-6 h-6 bg-[#BFEDC5] my-auto px-0.5 rounded-md">
          <div className="self-stretch flex min-h-4 w-4 my-auto" />
        </div>
      ),
      title: 'Manage Inventories',
      bgColor: 'bg-[#BFEDC5]'
    }
  ];

  return (
    <section className="self-stretch flex w-full items-stretch gap-5 flex-wrap justify-between mt-[52px] max-md:max-w-full max-md:mt-10">
      {features.map((feature, index) => (
        <button
          key={index}
          className="justify-center items-center border flex min-h-[60px] gap-2.5 pr-3 py-[18px] rounded-[10px] border-solid border-[#BFBFBF] hover:border-[#5C40FF] hover:bg-[#5C40FF]/5 transition-all duration-200"
        >
          {feature.icon}
          <div className="self-stretch flex items-center gap-2.5 text-base text-[#383838] font-normal text-center justify-center my-auto">
            <span className="text-[#383838] text-base leading-6 self-stretch my-auto">
              {feature.title}
            </span>
          </div>
        </button>
      ))}
    </section>
  );
};

export default Features;
