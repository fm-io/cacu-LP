import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="justify-center items-stretch border bg-white flex w-full max-w-[1400px] flex-col mt-[50px] pt-[47px] pb-[70px] px-[70px] rounded-[60px] border-solid border-[#E6E6E6] max-md:max-w-full max-md:mt-10 max-md:px-5">
      <div className="self-center flex w-[1235px] max-w-full flex-wrap">
        <div className="min-w-60 grow shrink w-[441px] max-md:max-w-full">
          <div className="flex w-full flex-col items-stretch max-md:max-w-full">
            <div className="flex w-full items-center gap-2.5 text-xl text-[#7F7F7F] font-normal leading-8 justify-center max-md:max-w-full">
              <p className="text-[#7F7F7F] text-xl leading-8 self-stretch flex-1 shrink basis-[0%] my-auto max-md:max-w-full">
                Simplifying business management for small businesses —
                bookkeeping, inventory, payroll, and more in one place.
              </p>
            </div>
            <div className="mt-5">
              <div className="flex items-center gap-2.5">
                <img
                  src="https://api.builder.io/api/v1/image/assets/42fc62c36cb143f78e270f0e20d5116b/119007dc555a81f885784376c27e21471e97bf0e?placeholderIfAbsent=true"
                  className="aspect-[0.86] object-contain w-[18px] self-stretch shrink-0 my-auto"
                  alt="Social media icon"
                />
                <img
                  src="https://api.builder.io/api/v1/image/assets/42fc62c36cb143f78e270f0e20d5116b/7e8437df8c7217a1f2689608f83c89641424bcbe?placeholderIfAbsent=true"
                  className="aspect-[0.97] object-contain w-[31px] self-stretch shrink-0 my-auto"
                  alt="Social media icon"
                />
                <img
                  src="https://api.builder.io/api/v1/image/assets/42fc62c36cb143f78e270f0e20d5116b/8f296c346211eda75607bf5318df4573d91e7c53?placeholderIfAbsent=true"
                  className="aspect-[0.97] object-contain w-[31px] self-stretch shrink-0 my-auto"
                  alt="Social media icon"
                />
              </div>
            </div>
          </div>
        </div>
        <nav className="flex min-w-60 items-center gap-[30px] max-md:max-w-full">
          <div className="self-stretch whitespace-nowrap w-[134px] my-auto">
            <h3 className="text-[#242424] text-xl font-extrabold leading-8">
              Product
            </h3>
            <ul className="w-full text-base text-[#7F7F7F] font-normal mt-5 space-y-5">
              <li><a href="#" className="text-[#7F7F7F] text-base leading-6 hover:text-[#5C40FF] transition-colors">Features</a></li>
              <li><a href="#" className="text-[#7F7F7F] text-base leading-6 hover:text-[#5C40FF] transition-colors">Pricing</a></li>
              <li><a href="#" className="text-[#7F7F7F] text-base leading-6 hover:text-[#5C40FF] transition-colors">Invoicing</a></li>
              <li><a href="#" className="text-[#7F7F7F] text-base leading-6 hover:text-[#5C40FF] transition-colors">Payroll</a></li>
              <li><a href="#" className="text-[#7F7F7F] text-base leading-6 hover:text-[#5C40FF] transition-colors">Inventory</a></li>
            </ul>
          </div>
          <div className="self-stretch w-[134px] my-auto">
            <h3 className="text-[#242424] text-xl font-extrabold leading-8">
              Company
            </h3>
            <ul className="w-full text-base text-[#7F7F7F] font-normal mt-5 space-y-5">
              <li><a href="#" className="text-[#7F7F7F] text-base leading-6 hover:text-[#5C40FF] transition-colors">About Us</a></li>
              <li><a href="#" className="text-[#7F7F7F] text-base leading-6 hover:text-[#5C40FF] transition-colors">Careers</a></li>
              <li><a href="#" className="text-[#7F7F7F] text-base leading-6 hover:text-[#5C40FF] transition-colors">Press</a></li>
              <li><a href="#" className="text-[#7F7F7F] text-base leading-6 hover:text-[#5C40FF] transition-colors">Contact</a></li>
              <li><a href="#" className="text-[#7F7F7F] text-base leading-6 hover:text-[#5C40FF] transition-colors">Partner With Us</a></li>
            </ul>
          </div>
          <div className="self-stretch w-[134px] my-auto">
            <h3 className="text-[#242424] text-xl font-extrabold leading-8">
              Resources
            </h3>
            <ul className="w-full text-base text-[#7F7F7F] font-normal mt-5 space-y-5">
              <li><a href="#" className="text-[#7F7F7F] text-base leading-6 hover:text-[#5C40FF] transition-colors">Blog</a></li>
              <li><a href="#" className="text-[#7F7F7F] text-base leading-6 hover:text-[#5C40FF] transition-colors">Help Center</a></li>
              <li><a href="#" className="text-[#7F7F7F] text-base leading-6 hover:text-[#5C40FF] transition-colors">Guides & Tutorials</a></li>
              <li><a href="#" className="text-[#7F7F7F] text-base leading-6 hover:text-[#5C40FF] transition-colors">Community</a></li>
              <li><a href="#" className="text-[#7F7F7F] text-base leading-6 hover:text-[#5C40FF] transition-colors">FAQs</a></li>
            </ul>
          </div>
        </nav>
      </div>
      <div className="flex w-full flex-col items-stretch text-xl text-[#7F7F7F] font-normal leading-[1.6] justify-center mt-[50px] max-md:max-w-full max-md:mt-10">
        <img
          src="https://api.builder.io/api/v1/image/assets/42fc62c36cb143f78e270f0e20d5116b/6c208c661d1f26b8802b151c5babdfbf95c612d1?placeholderIfAbsent=true"
          className="aspect-[1000] object-contain w-full stroke-[1px] stroke-[#7F7F7F] self-center"
          alt="Divider line"
        />
        <p className="text-[#7F7F7F] text-xl leading-8 mt-10 max-md:max-w-full">
          © 2025 CACU. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
