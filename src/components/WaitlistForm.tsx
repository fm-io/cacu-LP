import React, { useState } from 'react';

const WaitlistForm: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      // Here you would typically send the email to your backend
      console.log('Waitlist signup:', email);
      setIsSubmitted(true);
      setEmail('');
    }
  };

  return (
    <section className="self-stretch flex flex-col items-center text-xl font-extrabold justify-center bg-[#090619] mt-[175px] px-20 py-[111px] max-md:max-w-full max-md:mt-10 max-md:px-5 max-md:py-[100px]">
      <div className="flex mb-[-22px] w-[751px] max-w-full flex-col items-center max-md:mb-2.5">
        <h2 className="self-stretch text-[#EFECFF] text-center text-6xl leading-[72px] max-md:max-w-full max-md:text-[40px] max-md:leading-[53px]">
          Ready to Transform Your Business?
        </h2>
        <p className="text-white text-center text-xl font-normal leading-8 w-[582px] mt-[30px] max-md:max-w-full">
          Join thousands of business owners who trust CACU to manage their
          businesses and be the first to know when we launch
        </p>
        
        {isSubmitted ? (
          <div className="justify-center items-center flex min-h-20 w-[370px] max-w-full gap-4 text-[#242424] leading-[1.6] bg-green-500 mt-[30px] p-6 rounded-[10px] max-md:px-5">
            <span className="text-white text-xl leading-8 self-stretch my-auto">
              Thank you for joining!
            </span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="w-full max-w-[370px] mt-[30px]">
            <div className="flex flex-col gap-4">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                required
                className="w-full px-6 py-4 rounded-[10px] text-[#242424] text-lg leading-6 border border-gray-300 focus:border-[#5C40FF] focus:outline-none focus:ring-2 focus:ring-[#5C40FF]/20"
              />
              <button
                type="submit"
                className="justify-center items-center flex min-h-20 w-full gap-4 text-[#242424] leading-[1.6] bg-white p-6 rounded-[10px] hover:bg-gray-100 transition-colors max-md:px-5"
              >
                <span className="text-[#242424] text-xl leading-8 self-stretch my-auto">
                  Join the Waitlist
                </span>
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};


export default WaitlistForm;

