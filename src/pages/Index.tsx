import React from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import BusinessTools from '@/components/BusinessTools';
import FAQ from '@/components/FAQ';
import Footer from '@/components/Footer';
import WaitlistForm from '@/components/WaitlistForm';
import HowItWorks from '@/components/HowItWorks';
import IndexTwo from './IndexTwo';

const Index: React.FC = () => {
  return (
    <div className="px-[17px]">
      <main className="flex w-full flex-col overflow-hidden items-center bg-[#F2F2F2] pt-3.5 pb-[93px] max-md:max-w-full">

        <Header />
        <Hero />
        <Features />

        {/* Download CACU Section */}
        <section className="flex flex-col items-center mt-[109px] max-md:mt-10">
          <button className="justify-center items-center border flex min-h-10 w-40 gap-4 text-sm text-[#242424] bg-[#EFECFF] px-6 py-2.5 rounded-[48px] border-[#D6CFFF] hover:bg-[#E0D9FF]">
            <span>Download CACU</span>
          </button>

          <h2 className="text-black text-6xl font-extrabold leading-[72px] mt-5 max-md:text-[40px]">
            Run your business with ease
          </h2>
        </section>

        {/* Business Overview Section */}
        <section className="relative min-h-[699px] w-full max-w-[1462px] text-xl text-black text-center leading-8 pt-[52px] pb-[597px] px-[70px] max-md:px-5 max-md:pb-[100px]">
          <img
            src="https://api.builder.io/api/v1/image/assets/42fc62c36cb143f78e270f0e20d5116b/2826e7da51244c3ae221588f3dc4d808b9388074?placeholderIfAbsent=true"
            className="absolute h-full w-full object-cover inset-0"
            alt="Business overview background"
          />
          <p className="relative mb-[-119px] max-md:mb-2.5">
            CACU brings everything together in one place so you can stop switching between apps and start growing your business.
          </p>
        </section>

        {/* Trusted by SMEs Section */}
        <IndexTwo />

        {/* More Than A Tool Section */}
        <section className="bg-[rgba(255,253,239,1)] w-full flex justify-center px-[70px] py-[74px] mt-[77px] max-md:px-5 max-md:mt-10">
          <div className="flex items-center justify-center gap-[144px] max-w-[1400px] w-full flex-wrap">

            {/* Left Text */}
            <div className="w-[523px] max-md:w-full">
              <h2 className="text-[#242424] text-6xl font-extrabold leading-[72px] max-md:text-[40px]">
                More Than A Tool
              </h2>
              <p className="text-black text-2xl leading-8 mt-4">
                We're your business growth partner, every step of the way.
              </p>

              <button className="flex justify-center items-center min-h-20 w-[250px] bg-[#5C40FF] text-white text-xl mt-4 p-6 rounded-lg hover:bg-[#4A2FE7]">
                Join the Community
              </button>
            </div>

            {/* Right Image */}
            <img
              src="https://api.builder.io/api/v1/image/assets/42fc62c36cb143f78e270f0e20d5116b/a17268d3c28ba96db459b72509f2cc8505000a8f?placeholderIfAbsent=true"
              className="w-[700px] rounded-[20px] object-cover max-md:w-full"
              alt="Community"
            />
          </div>
        </section>

        {/* Purple SME Section */}
        <section className="bg-[#5C40FF] flex w-full max-w-[1282px] items-stretch gap-5 flex-wrap justify-between mt-10 px-1 rounded-[20px]">
          <div className="bg-[rgba(113,66,255,0.06)]">
            <div className="bg-[rgba(255,255,255,0.06)] h-[510px]" />
          </div>

          <div className="flex flex-col text-xl text-white text-center my-auto max-md:max-w-full">
            <p className="text-[#EFE9FF] text-xl">Trusted by SMEs</p>
            <h2 className="text-white text-6xl font-extrabold leading-[72px] mt-5 max-md:text-[40px]">
              Running A Business Shouldn't Feel This Hard.
            </h2>
            <p className="text-white text-xl leading-8 mt-5 mx-5 max-md:mx-2">
              Cacu is built with powerful features to help you manage and grow your business efficiently.
              Create invoices, track sales & expenses, manage inventory, and unlock credits — all in one solution.
            </p>
          </div>

          <div className="bg-[rgba(113,66,255,0.06)]">
            <div className="bg-[rgba(255,255,255,0.06)] h-[510px]" />
          </div>
        </section>

        <button className="justify-center items-center flex min-h-[83px] w-[526px] text-xl text-white bg-[#242424] mt-5 px-6 py-[26px] rounded-[18px] hover:bg-[#1a1a1a] max-md:w-full">
          <span>Get Started Now</span>
        </button>

        <BusinessTools />

        {/* Why Choose CACU Section */}
        <section className="flex flex-col items-center mt-[114px] max-md:mt-10">
          <h2 className="text-[#242424] text-6xl font-extrabold leading-[72px] max-md:text-[40px]">
            Why <span className="text-[#5C40FF]">Choose</span> CACU?
          </h2>
          <p className="text-black text-xl leading-8 mt-4 max-md:max-w-full">
            Built for business owners who want growth without sacrificing power.
          </p>
          <img
            src="https://api.builder.io/api/v1/image/assets/42fc62c36cb143f78e270f0e20d5116b/e525d4ed-cda4-4075-8348-a354a093e0a0?placeholderIfAbsent=true"
            className="w-full max-w-[1246px] mt-4 object-contain"
            alt="Why choose CACU infographic"
          />
        </section>

        {/* How It Works */}
        <HowItWorks />

        {/* Bottom Image */}
        <img
          src="https://api.builder.io/api/v1/image/assets/42fc62c36cb143f78e270f0e20d5116b/2d1ae0e68683170dafe884c60c0f2ee6d88fa1dd?placeholderIfAbsent=true"
          className="aspect-[2.26] object-contain w-full max-md:max-w-full"
          alt="Process illustration"
        />

        <FAQ />
        <WaitlistForm />
        <Footer />

      </main>
    </div>
  );
};

export default Index;
