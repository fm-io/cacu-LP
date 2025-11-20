import React from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import BusinessTools from '@/components/BusinessTools';
import FAQ from '@/components/FAQ';
import Footer from '@/components/Footer';
import WaitlistForm from '@/components/WaitlistForm';
import IndexTwo from './IndexTwo';
import body from "../assets/dc.png";
import HowItWorks from '@/components/HowItWorks';



const Index: React.FC = () => {
  return (
    <div className="px-[17px]">
      <main className="flex w-full flex-col overflow-hidden items-center bg-[#F2F2F2] pt-3.5 pb-[93px] max-md:max-w-full">
        <Header />
        <Hero />
        <Features />
        
        {/* Download CACU Section */}
        <section className="flex flex-col items-center mt-[109px] max-md:mt-10">
          <h2 className="text-black text-6xl font-extrabold leading-[72px] mt-5 max-md:max-w-full max-md:text-[40px]">
            Run your business with ease
          </h2>
        </section>

        {/* Business Overview Section */}
        <section className="flex flex-col relative min-h-[699px] w-full max-w-[1462px] items-center text-xl text-black font-normal text-center leading-8 pt-[52px] pb-[597px] px-[70px] max-md:max-w-full max-md:pb-[100px] max-md:px-5">
          <img
            src="https://api.builder.io/api/v1/image/assets/42fc62c36cb143f78e270f0e20d5116b/2826e7da51244c3ae221588f3dc4d808b9388074?placeholderIfAbsent=true"
            className="absolute h-full w-full object-cover inset-0"
            alt="Business overview background"
          />
          <p className="relative mb-[-119px] max-md:max-w-full max-md:mb-2.5">
            CACU brings everything together in one place so you can stop
            switching between apps and start growing your business.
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

              <button className="flex justify-center items-center min-h-20 w-[250px] bg-[#5C40FF] text-white text-xl mt-4 p-6 rounded-lg hover:bg-[#4A2FE7] transition-colors">
                Join the Community
              </button>
            </div>

            {/* Right Image */}
            <img
              src="https://api.builder.io/api/v1/image/assets/42fc62c36cb143f78e270f0e20d5116b/a17268d3c28ba96db459b72509f2cc8505000a8f?placeholderIfAbsent=true"
              className="w-[700px] rounded-[20px] object-cover max-md:w-full"
              alt="Community illustration"
            />
          </div>
        </section>

        
        <HowItWorks />


        <img
          src="https://api.builder.io/api/v1/image/assets/42fc62c36cb143f78e270f0e20d5116b/2d1ae0e68683170dafe884c60c0f2ee6d88fa1dd?placeholderIfAbsent=true"
          className="aspect-[2.26] object-contain w-full self-stretch max-md:max-w-full -mt-40"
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
