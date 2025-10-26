import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="justify-between items-center flex w-full max-w-[1312px] gap-[40px_100px] text-base font-normal flex-wrap px-5 py-4 rounded-[20px] max-md:max-w-full">
      <nav className="items-center self-stretch flex min-w-60 gap-4 text-[#5C40FF] flex-wrap bg-[#E9ECFF] my-auto px-4 py-2 rounded-[64px] max-md:max-w-full">
        <button className="justify-center items-center self-stretch flex gap-3 whitespace-nowrap my-auto px-6 py-3 rounded-[64px] max-md:px-5 hover:bg-white/20 transition-colors">
          <span className="text-[#5C40FF] text-base leading-6 self-stretch my-auto">
            Home
          </span>
        </button>
        <button className="justify-center items-center self-stretch flex gap-3 whitespace-nowrap my-auto px-6 py-3 rounded-[64px] max-md:px-5 hover:bg-white/20 transition-colors">
          <span className="text-[#5C40FF] text-base leading-6 self-stretch my-auto">
            About
          </span>
        </button>
        <button className="justify-center items-center self-stretch flex gap-3 whitespace-nowrap my-auto px-6 py-3 rounded-[64px] max-md:px-5 hover:bg-white/20 transition-colors">
          <span className="text-[#5C40FF] text-base leading-6 self-stretch my-auto">
            Features
          </span>
        </button>
        <button className="justify-center items-center self-stretch flex gap-3 my-auto px-6 py-3 rounded-[64px] max-md:px-5 hover:bg-white/20 transition-colors">
          <span className="text-[#5C40FF] text-base leading-6 self-stretch my-auto">
            How It Works
          </span>
        </button>
        <button className="justify-center items-center self-stretch flex gap-3 whitespace-nowrap my-auto px-6 py-3 rounded-[64px] max-md:px-5 hover:bg-white/20 transition-colors">
          <span className="text-[#5C40FF] text-base leading-6 self-stretch my-auto">
            Pricing
          </span>
        </button>
      </nav>
      <button className="items-center self-stretch flex gap-3 text-white bg-[#5C40FF] my-auto px-6 py-3 rounded-lg max-md:px-5 hover:bg-[#4A2FE7] transition-colors">
        <span className="text-white text-base leading-6 self-stretch my-auto">
          Get Started
        </span>
      </button>
    </header>
  );
};

export default Header;
