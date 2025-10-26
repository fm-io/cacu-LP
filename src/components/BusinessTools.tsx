import React from 'react';

const BusinessTools: React.FC = () => {
  const tools = [
    { name: 'Bookkeeping', icon: 'vuesax/linear/book' },
    { name: 'Reports', icon: 'vuesax/linear/receipt-edit' },
    { name: 'Analytics', icon: 'vuesax/linear/setting' },
    { name: 'Invoicing & Receipts', icon: '' },
    { name: 'Transaction & Sales', icon: '' },
    { name: 'Credit & Marketplace', icon: 'vuesax/linear/moneys' },
    { name: 'Payroll & HR', icon: 'vuesax/linear/layer' },
    { name: 'Inventories', icon: 'vuesax/linear/tag-2' }
  ];

  return (
    <section className="flex flex-col self-stretch relative min-h-[1194px] w-full items-stretch mt-[50px] mx-2.5 pt-[61px] px-20 max-md:max-w-full max-md:mt-10 max-md:px-5">
      <img
        src="https://api.builder.io/api/v1/image/assets/42fc62c36cb143f78e270f0e20d5116b/296d250c29c12751749ef6fbf5108169c77643ff?placeholderIfAbsent=true"
        className="absolute h-full w-full object-cover inset-0"
        alt="Background"
      />
      <div className="relative max-md:max-w-full">
        <div className="gap-5 flex max-md:flex-col max-md:items-stretch">
          <div className="w-9/12 max-md:w-full max-md:ml-0">
            <div className="relative flex w-full flex-col items-stretch max-md:max-w-full max-md:mt-10">
              <div className="self-center flex w-[516px] max-w-full items-start gap-[40px_100px] flex-wrap">
                <div className="flex-1 mt-[133px] max-md:mt-10">
                  <div className="bg-white shadow-[15px_18px_50px_rgba(168,168,168,0.12)] flex min-h-[120px] w-[121px] items-center justify-center h-[121px] rounded-[36px]">
                    <div className="self-stretch flex min-h-20 w-20 my-auto" />
                  </div>
                  <div className="flex w-full items-center gap-2.5 text-xl text-[#242424] font-normal whitespace-nowrap leading-[1.6] justify-center mt-[18px]">
                    <span className="self-stretch my-auto">Bookkeeping</span>
                  </div>
                </div>
                <div className="flex flex-col items-stretch justify-center flex-1">
                  <div className="bg-white shadow-[15px_18px_50px_rgba(168,168,168,0.12)] self-center flex min-h-[120px] w-[120px] items-center justify-center h-[120px] rounded-[36px]">
                    <div className="self-stretch flex min-h-[70px] w-[70px] my-auto" />
                  </div>
                  <div className="flex w-full items-center gap-2.5 text-xl text-[#242424] font-normal whitespace-nowrap leading-[1.6] justify-center mt-[19px]">
                    <span className="self-stretch my-auto">Reports</span>
                  </div>
                </div>
              </div>
              <div className="mt-[87px] max-md:max-w-full max-md:mt-10">
                <div className="gap-5 flex max-md:flex-col max-md:items-stretch">
                  <div className="w-3/12 max-md:w-full max-md:ml-0">
                    <div className="flex w-full flex-col items-stretch text-xl text-[#242424] font-normal leading-[1.6] justify-center max-md:mt-10">
                      <div className="bg-white shadow-[15px_18px_50px_rgba(168,168,168,0.12)] self-center flex min-h-[120px] w-[120px] h-[120px] rounded-[36px]" />
                      <div className="flex w-full items-center gap-2.5 justify-center mt-[19px]">
                        <span className="self-stretch my-auto">Invoicing & Receipts</span>
                      </div>
                    </div>
                  </div>
                  <div className="w-9/12 ml-5 max-md:w-full max-md:ml-0">
                    <div className="flex grow flex-col items-center text-center max-md:max-w-full max-md:mt-10">
                      <h2 className="text-[#242424] text-6xl font-extrabold leading-[72px] max-md:max-w-full max-md:text-[40px] max-md:leading-[53px]">
                        Everything Your{" "}
                        <span className="text-[#5C40FF]">Business</span>{" "}
                        Needs
                      </h2>
                      <p className="text-[#242424] text-2xl font-normal leading-8 mt-5 max-md:max-w-full">
                        Powerful tools designed to save you time and help
                        you make smarter business decisions.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="w-3/12 ml-5 max-md:w-full max-md:ml-0">
            <div className="relative flex flex-col mt-[133px] max-md:mt-10">
              <div className="flex w-[120px] max-w-full flex-col items-stretch justify-center">
                <div className="bg-white shadow-[15px_18px_50px_rgba(168,168,168,0.12)] flex min-h-[120px] w-full items-center justify-center h-[120px] rounded-[36px]">
                  <div className="self-stretch flex min-h-[70px] w-[70px] my-auto" />
                </div>
                <div className="self-center flex items-center gap-2.5 text-xl text-[#242424] font-normal whitespace-nowrap leading-[1.6] justify-center mt-[18px]">
                  <span className="self-stretch my-auto">Analytics</span>
                </div>
              </div>
              <div className="flex w-[183px] max-w-full flex-col items-stretch text-xl text-[#242424] font-normal leading-[1.6] justify-center mt-[88px] max-md:mt-10">
                <div className="bg-white shadow-[15px_18px_50px_rgba(168,168,168,0.12)] self-center flex min-h-[120px] w-[120px] h-[120px] rounded-[36px]" />
                <div className="flex w-full items-center gap-2.5 justify-center mt-[18px]">
                  <span className="self-stretch my-auto">Transaction & Sales</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="relative self-center z-10 flex w-[950px] max-w-full items-stretch gap-[40px_100px] flex-wrap mt-[101px] -mb-3.5 max-md:mt-10 max-md:mb-2.5">
        <div className="grow shrink basis-auto max-md:max-w-full">
          <div className="gap-5 flex max-md:flex-col max-md:items-stretch">
            <div className="w-[32%] max-md:w-full max-md:ml-0">
              <div className="flex w-full flex-col items-stretch justify-center max-md:mt-10">
                <div className="bg-white shadow-[15px_18px_50px_rgba(168,168,168,0.12)] self-center flex min-h-[120px] w-[120px] items-center justify-center h-[120px] rounded-[36px]">
                  <div className="self-stretch flex min-h-[70px] w-[70px] my-auto" />
                </div>
                <div className="flex w-full items-center gap-2.5 text-xl text-[#242424] font-normal leading-[1.6] justify-center mt-[18px]">
                  <span className="self-stretch my-auto">Credit & Marketplace</span>
                </div>
              </div>
            </div>
            <div className="w-[68%] ml-5 max-md:w-full max-md:ml-0">
              <div className="flex w-full flex-col items-stretch mt-[120px] max-md:max-w-full max-md:mt-10">
                <div className="self-center flex w-[120px] max-w-full flex-col items-stretch justify-center ml-[15px]">
                  <div className="bg-white shadow-[15px_18px_50px_rgba(168,168,168,0.12)] flex min-h-[120px] w-full items-center justify-center h-[120px] rounded-[36px]">
                    <div className="self-stretch flex min-h-[70px] w-[70px] my-auto" />
                  </div>
                  <div className="flex w-full items-center gap-2.5 text-xl text-[#242424] font-normal leading-[1.6] justify-center mt-[18px]">
                    <span className="self-stretch my-auto">Payroll & HR</span>
                  </div>
                </div>
                <button className="justify-center items-center bg-[#5C40FF] flex min-h-20 gap-4 text-xl text-white font-normal leading-[1.6] mt-[74px] p-6 rounded-lg max-md:mt-10 max-md:px-5 hover:bg-[#4A2FE7] transition-colors">
                  <span className="self-stretch my-auto">Sign in</span>
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-stretch justify-center">
          <div className="bg-white shadow-[15px_18px_50px_rgba(168,168,168,0.12)] flex min-h-[120px] w-[120px] items-center justify-center h-[120px] rounded-[36px]">
            <div className="self-stretch flex min-h-[70px] w-[70px] my-auto" />
          </div>
          <div className="self-center flex items-center gap-2.5 text-xl text-[#242424] font-normal whitespace-nowrap leading-[1.6] justify-center mt-[18px]">
            <span className="self-stretch my-auto">Inventories</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BusinessTools;
