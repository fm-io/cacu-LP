import React from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import BusinessTools from '@/components/BusinessTools';
import FAQ from '@/components/FAQ';
import Footer from '@/components/Footer';
import WaitlistForm from '@/components/WaitlistForm';

const Index: React.FC = () => {
  return (
    <div className="px-[17px]">
      <main className="flex w-full flex-col overflow-hidden items-center bg-[#F2F2F2] pt-3.5 pb-[93px] max-md:max-w-full">
        <Header />
        <Hero />
        <Features />
        
        {/* Download CACU Section */}
        <section className="flex flex-col items-center mt-[109px] max-md:mt-10">
          <button className="justify-center items-center border flex min-h-10 w-40 max-w-full gap-4 text-sm text-[#242424] font-normal leading-none bg-[#EFECFF] px-6 py-2.5 rounded-[48px] border-solid border-[#D6CFFF] hover:bg-[#E0D9FF] transition-colors max-md:px-5">
            <span className="text-[#242424] text-sm leading-5 self-stretch my-auto">
              Download CACU
            </span>
          </button>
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
        <section className="bg-[rgba(92,64,255,1)] flex w-full max-w-[1282px] items-stretch gap-5 flex-wrap justify-between mt-10 px-px rounded-[20px] max-md:max-w-full">
          <div className="bg-[rgba(113,66,255,0.06)]">
            <div className="bg-[rgba(255,255,255,0.06)] flex shrink-0 h-[510px]" />
          </div>
          <div className="flex flex-col items-stretch text-xl text-white font-normal text-center my-auto max-md:max-w-full">
            <p className="text-[#5C40FF] text-xl leading-8 self-center">
              Trusted by SMEs
            </p>
            <h2 className="text-white text-6xl font-extrabold leading-[72px] mt-5 max-md:max-w-full max-md:text-[40px] max-md:leading-[53px]">
              Running A Business Shouldn't Feel This Hard.
            </h2>
            <p className="text-white text-xl leading-8 mt-5 mx-[19px] max-md:max-w-full max-md:mr-2.5">
              Cacu is built with powerful features you need to help you manage
              and grow your business efficiently. Create invoices, track sales &
              expenses, manage inventory, and unlock credits with professional
              reports all in one solution for your business.
            </p>
          </div>
          <div className="bg-[rgba(113,66,255,0.06)]">
            <div className="bg-[rgba(255,255,255,0.06)] flex shrink-0 h-[510px]" />
          </div>
        </section>

        <button className="justify-center items-center flex min-h-[83px] w-[526px] max-w-full gap-4 text-xl text-white font-normal leading-[1.6] bg-[#242424] mt-5 px-6 py-[26px] rounded-[18px] hover:bg-[#1a1a1a] transition-colors max-md:px-5">
          <span className="text-white text-xl leading-8 self-stretch my-auto">
            Get Started Now
          </span>
        </button>

        <BusinessTools />

        {/* Why Choose CACU Section */}
        <section className="flex flex-col items-center mt-[114px] max-md:mt-10">
          <h2 className="text-[#242424] text-6xl font-extrabold leading-[72px] max-md:max-w-full max-md:text-[40px]">
            Why <span className="text-[#5C40FF]">Choose</span> CACU?
          </h2>
          <p className="text-black text-xl font-normal leading-8 mt-4 max-md:max-w-full">
            Built for business owners who want growth without sacrificing power.
          </p>
          <img
            src="https://api.builder.io/api/v1/image/assets/42fc62c36cb143f78e270f0e20d5116b/e525d4ed-cda4-4075-8348-a354a093e0a0?placeholderIfAbsent=true"
            className="aspect-[1.03] object-contain w-full max-w-[1246px] mt-4 max-md:max-w-full"
            alt="Why choose CACU infographic"
          />
        </section>

        {/* More Than A Tool Section */}
        <section className="bg-[rgba(255,253,239,1)] self-stretch flex w-full flex-col items-stretch justify-center mt-[77px] px-[70px] py-[74px] max-md:max-w-full max-md:mt-10 max-md:px-5">
          <div className="flex items-center gap-[40px_144px] flex-wrap max-md:max-w-full">
            <div className="self-stretch min-w-60 w-[523px] my-auto max-md:max-w-full">
              <div className="w-full max-md:max-w-full">
                <h2 className="text-[#242424] text-6xl font-extrabold leading-[72px] max-md:max-w-full max-md:text-[40px]">
                  More Than A Tool
                </h2>
                <p className="text-black text-2xl font-normal leading-8 mt-4 max-md:max-w-full">
                  We're your business growth partner, every step of the way.
                </p>
              </div>
              <button className="justify-center items-center flex min-h-20 w-[250px] max-w-full gap-4 text-xl text-white font-normal leading-[1.6] bg-[#5C40FF] mt-4 p-6 rounded-lg hover:bg-[#4A2FE7] transition-colors max-md:px-5">
                <span className="text-white text-xl leading-8 self-stretch my-auto">
                  Join the Community
                </span>
              </button>
            </div>
            <img
              src="https://api.builder.io/api/v1/image/assets/42fc62c36cb143f78e270f0e20d5116b/a17268d3c28ba96db459b72509f2cc8505000a8f?placeholderIfAbsent=true"
              className="aspect-[1] object-contain w-[700px] self-stretch min-w-60 my-auto rounded-[20px] max-md:max-w-full"
              alt="Community illustration"
            />
          </div>
        </section>

        {/* How It Works Section */}
        <section className="flex w-full max-w-[1482px] flex-col items-center mt-[42px] pt-10 pb-[249px] px-[41px] rounded-[40px] max-md:max-w-full max-md:mt-10 max-md:pb-[100px] max-md:px-5">
          <button className="justify-center items-center border flex min-h-10 w-40 max-w-full gap-4 text-sm text-[#242424] font-normal leading-none bg-[#E9ECFF] px-6 py-2.5 rounded-[48px] border-solid border-[#C8CEFF] hover:bg-[#E0D9FF] transition-colors max-md:px-5">
            <span className="text-[#242424] text-sm leading-5 self-stretch my-auto">
              How it Works
            </span>
          </button>
          <h2 className="text-[#101010] text-6xl font-extrabold leading-[72px] mt-[30px] max-md:max-w-full max-md:text-[40px]">
            Get Up And <span className="text-[#5C40FF]">Running</span> In Minutes
          </h2>
          
          <div className="self-stretch mb-[-50px] mt-10 max-md:max-w-full max-md:mb-2.5">
            <div className="gap-5 flex max-md:flex-col max-md:items-stretch">
              {/* Step One */}
              <div className="w-[33%] max-md:w-full max-md:ml-0">
                <div className="aspect-[1/1] border bg-[#F5F6FF] flex flex-col items-stretch w-full py-[30px] rounded-[20px] border-solid border-[#D6CFFF] max-md:max-w-full max-md:mt-10">
                  <p className="text-[#909EFF] text-xl font-normal leading-[1.6] mr-[30px] max-md:mr-2.5">
                    Step One
                  </p>
                  <div className="flex w-full flex-col items-stretch mt-[50px] px-[30px] max-md:max-w-full max-md:mt-10 max-md:px-5">
                    <div className="bg-white flex w-[360px] max-w-full items-center ml-2.5 pl-[33px] rounded-[20px] max-md:pl-5">
                      <div className="self-stretch flex mr-[-140px] flex-col items-center grow shrink-0 basis-0 w-fit my-auto">
                        <div className="bg-[rgba(247,246,247,1)] flex w-[66px] shrink-0 h-[66px] rounded-[50%]" />
                        <div className="bg-[rgba(247,246,247,1)] self-stretch flex shrink-0 h-2 mt-[60px] rounded-md max-md:mt-10" />
                        <div className="bg-[rgba(247,246,247,1)] flex w-[210px] shrink-0 h-2 mt-1.5 rounded-md" />
                      </div>
                      <div className="self-stretch z-10 flex w-[204px] shrink-0 h-[257px] my-auto border-l-2 border-[rgba(92,64,255,1)] max-md:mr-[-17px]" />
                    </div>
                    <button className="justify-center items-center border flex min-h-[50px] gap-2.5 text-[22px] text-[#242424] font-normal leading-none bg-[#E9ECFF] mt-[50px] px-2.5 py-[9px] rounded-[30px] border-solid border-[#C8CEFF] hover:bg-[#E0D9FF] transition-colors max-md:mt-10">
                      <span className="text-[#242424] self-stretch my-auto">
                        Create Account
                      </span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Step Two */}
              <div className="w-[33%] ml-5 max-md:w-full max-md:ml-0">
                <div className="aspect-[1/1] border bg-[#F5F6FF] flex flex-col items-stretch font-normal w-full py-[30px] rounded-[20px] border-solid border-[#C8CEFF] max-md:max-w-full max-md:mt-10">
                  <p className="text-[#909EFF] text-xl leading-[1.6] mr-7 max-md:mr-2.5">
                    Step Two
                  </p>
                  <div className="flex w-full flex-col items-stretch text-[22px] text-black leading-none mt-[57px] px-[30px] max-md:max-w-full max-md:mt-10 max-md:px-5">
                    <img
                      src="https://api.builder.io/api/v1/image/assets/42fc62c36cb143f78e270f0e20d5116b/167d0319-11ce-4639-8c97-0ce0883ea844?placeholderIfAbsent=true"
                      className="aspect-[2.26] object-contain w-full bg-white shadow-[3px_7px_6px_rgba(0,0,0,0.04)] ml-2.5 rounded-xl"
                      alt="Data input interface"
                    />
                    <button className="justify-center items-center border flex min-h-[50px] gap-2.5 bg-[#E9ECFF] mt-[73px] px-2.5 py-[9px] rounded-[30px] border-solid border-[#C8CEFF] hover:bg-[#E0D9FF] transition-colors max-md:mt-10">
                      <span className="leading-8 self-stretch my-auto">
                        Add your Data
                      </span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Step Three */}
              <div className="w-[33%] ml-5 max-md:w-full max-md:ml-0">
                <div className="bg-[rgba(245,246,255,1)] border flex w-full flex-col mx-auto p-[30px] rounded-[20px] border-[rgba(200,206,255,1)] border-solid max-md:max-w-full max-md:mt-10 max-md:px-5">
                  <div className="flex w-[245px] max-w-full flex-col">
                    <p className="text-[#909EFF] text-xl font-normal leading-[1.6]">
                      Step Three
                    </p>
                    <div className="bg-[rgba(228,231,255,1)] flex w-40 max-w-full flex-col items-center mt-[76px] px-[17px] py-[27px] rounded-[20px] max-md:mt-10">
                      <div className="bg-[rgba(246,246,246,1)] flex min-h-14 w-14 items-center gap-2.5 h-14 px-[13px] py-3.5 rounded-[28px]">
                        <div className="self-stretch flex min-h-7 w-7 my-auto" />
                      </div>
                      <div className="bg-[rgba(255,255,253,1)] flex w-[78px] shrink-0 h-4 mt-[34px] rounded-[48px]" />
                      <div className="bg-[rgba(255,255,253,1)] self-stretch flex shrink-0 h-2 mt-4 rounded-[46px]" />
                      <div className="bg-[rgba(255,255,253,1)] flex w-[97px] shrink-0 h-2 mt-2 rounded-[46px]" />
                    </div>
                  </div>
                  <button className="justify-center items-center border flex min-h-[50px] gap-2.5 text-[22px] text-black font-normal leading-none bg-[#E9ECFF] mt-[22px] px-2.5 py-[9px] rounded-[30px] border-solid border-[#C8CEFF] hover:bg-[#E0D9FF] transition-colors">
                    <span className="leading-8 self-stretch my-auto">
                      Manage & Grow
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <img
          src="https://api.builder.io/api/v1/image/assets/42fc62c36cb143f78e270f0e20d5116b/2d1ae0e68683170dafe884c60c0f2ee6d88fa1dd?placeholderIfAbsent=true"
          className="aspect-[2.26] object-contain w-full self-stretch max-md:max-w-full"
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
