import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="flex flex-col items-center text-center">
      <div className="items-center flex gap-2.5 text-base text-white font-normal text-center bg-[#171040] mt-20 p-2.5 rounded-[130px] max-md:mt-10">
        <img
          src="https://api.builder.io/api/v1/image/assets/42fc62c36cb143f78e270f0e20d5116b/a86e74f9a969b4abf2506a364ff47ac295133f46?placeholderIfAbsent=true"
          className="aspect-[3.73] object-contain w-[153px] self-stretch shrink-0 gap-[-13px] my-auto"
          alt="User avatars"
        />
        <div className="self-stretch flex items-center gap-2.5 justify-center w-[139px] my-auto py-2.5">
          <span className="text-white text-base leading-6 self-stretch w-[139px] my-auto">
            Over 200 Users
          </span>
        </div>
      </div>

      <div className="flex w-[984px] max-w-full items-stretch gap-0.5 flex-wrap mt-[30px]">
        <img
          src="https://api.builder.io/api/v1/image/assets/42fc62c36cb143f78e270f0e20d5116b/8ec20b47d79b2aac42337d87201d222d19e904b9?placeholderIfAbsent=true"
          className="aspect-[0.93] object-contain w-[25px] shrink-0 mt-[59px] rounded-[5px] max-md:mt-10"
          alt="Decorative element"
        />
        <div className="flex flex-col items-stretch justify-center grow shrink-0 basis-0 w-fit max-md:max-w-full">
          <div className="flex w-full flex-col items-stretch text-center justify-center max-md:max-w-full">
            <h1 className="text-[#4530BF] text-6xl font-extrabold leading-[72px] max-md:max-w-full max-md:text-[40px] max-md:leading-[53px]">
              Simplified & Easy Bookkeeping For Small Businesses
            </h1>
            <p className="text-[#242424] text-xl font-normal leading-8 self-center mt-3 max-md:max-w-full">
              Manage your finances, track inventory, access credit and grow
              your business with ease —all in one place
            </p>
          </div>
          <div className="self-center flex gap-6 text-base font-normal mt-6">
            <button className="justify-center items-center flex gap-4 text-white bg-[#5C40FF] px-6 py-3 rounded-lg max-md:px-5 hover:bg-[#4A2FE7] transition-colors">
              <span className="text-white text-base leading-6 self-stretch my-auto">
                Get Started
              </span>
              <div className="self-stretch flex w-5 shrink-0 h-5 my-auto" />
            </button>
            <button className="justify-center items-center flex gap-4 text-[#5C40FF] px-6 py-3 rounded-lg border-2 border-solid border-[#5C40FF] max-md:px-5 hover:bg-[#5C40FF]/10 transition-colors">
              <span className="text-[#5C40FF] text-base leading-6 self-stretch my-auto">
                Dowload App
              </span>
              <img
                src="https://api.builder.io/api/v1/image/assets/42fc62c36cb143f78e270f0e20d5116b/db8bc9c9c444cbdc11e979cec14c39dab74e2e11?placeholderIfAbsent=true"
                className="aspect-[1] object-contain w-5 self-stretch shrink-0 h-5 my-auto"
                alt="Download icon"
              />
            </button>
          </div>
        </div>
      </div>

      <img
        src="https://api.builder.io/api/v1/image/assets/42fc62c36cb143f78e270f0e20d5116b/d409542ba6c48f6f66b682585d83a1d53e312d17?placeholderIfAbsent=true"
        className="aspect-[1.96] object-contain w-full max-w-[1312px] mt-10 max-md:max-w-full"
        alt="CACU dashboard preview"
      />
    </section>
  );
};

export default Hero;
