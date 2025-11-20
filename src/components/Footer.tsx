
import React from "react";
import { FaXTwitter } from "react-icons/fa6";
import { FaLinkedin, FaInstagram } from "react-icons/fa";

const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-[#F2F2F2] flex justify-center py-20 px-6">
      <div className="w-full max-w-[1400px] bg-white rounded-[60px] border border-[#E6E6E6] px-[70px] pt-[60px] pb-[60px]">

        {/* TOP SECTION */}
        <div className="flex flex-wrap justify-between gap-10">

          {/* LEFT — LOGO + TEXT + SOCIALS */}
          <div className="w-full md:w-[420px]">
            <img
              src="https://static.wixstatic.com/media/5f6d4a_18177f990584413e975e6ba25d2ba571~mv2.png/v1/fill/w_290,h_68,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/5f6d4a_18177f990584413e975e6ba25d2ba571~mv2.png"
              className="h-[48px] w-auto object-contain mb-5"
              alt="Cacu Logo"
            />

            <p className="text-[#7F7F7F] text-lg leading-7 max-w-[380px]">
              Simplifying business management for small businesses — bookkeeping,
              inventory, payroll, and more in one place.
            </p>

            {/* SOCIAL LINKS */}
            <div className="flex gap-4 mt-6">
              <a href="#" target="_blank" rel="noopener noreferrer">
                <FaXTwitter size={22} className="text-[#242424] hover:opacity-70 transition" />
              </a>
              <a href="https://www.instagram.com/getcacu/" target="_blank" rel="noopener noreferrer">
                <FaInstagram size={26} className="text-[#242424] hover:opacity-70 transition" />
              </a>
              <a
                href="https://www.linkedin.com/company/cacu/posts/?feedView=all"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaLinkedin size={26} className="text-[#242424] hover:opacity-70 transition" />
              </a>
            </div>
          </div>

          {/* RIGHT — NAVIGATION LINKS */}
          <div className="flex gap-20 mt-4">

            {/* PRODUCT */}
            <div>
              <h3 className="text-[#242424] text-xl font-semibold">Product</h3>
              <ul className="mt-5 space-y-4 text-[#7F7F7F] text-base">
                <li><a className="hover:text-[#5C40FF] transition" href="#">Features</a></li>
                <li><a className="hover:text-[#5C40FF] transition" href="#">Pricing</a></li>
                <li><a className="hover:text-[#5C40FF] transition" href="#">Invoicing</a></li>
                <li><a className="hover:text-[#5C40FF] transition" href="#">Payroll</a></li>
                <li><a className="hover:text-[#5C40FF] transition" href="#">Inventory</a></li>
              </ul>
            </div>

            {/* COMPANY */}
            <div>
              <h3 className="text-[#242424] text-xl font-semibold">Company</h3>
              <ul className="mt-5 space-y-4 text-[#7F7F7F] text-base">
                <li><a className="hover:text-[#5C40FF] transition" href="#">About Us</a></li>
                <li><a className="hover:text-[#5C40FF] transition" href="#">Careers</a></li>
                <li><a className="hover:text-[#5C40FF] transition" href="#">Press</a></li>
                <li><a className="hover:text-[#5C40FF] transition" href="#">Contact</a></li>
                <li><a className="hover:text-[#5C40FF] transition" href="#">Partner With Us</a></li>
              </ul>
            </div>

            {/* RESOURCES */}
            <div>
              <h3 className="text-[#242424] text-xl font-semibold">Resources</h3>
              <ul className="mt-5 space-y-4 text-[#7F7F7F] text-base">
                <li><a className="hover:text-[#5C40FF] transition" href="#">Blog</a></li>
                <li><a className="hover:text-[#5C40FF] transition" href="#">Help Center</a></li>
                <li><a className="hover:text-[#5C40FF] transition" href="#">Guides & Tutorials</a></li>
                <li><a className="hover:text-[#5C40FF] transition" href="#">Community</a></li>
                <li><a className="hover:text-[#5C40FF] transition" href="#">FAQs</a></li>
              </ul>
            </div>

          </div>
        </div>

        {/* DIVIDER */}
        <div className="w-full border-t border-[#DCDCDC] mt-14"></div>

        {/* COPYRIGHT */}
        <p className="text-[#7F7F7F] text-lg mt-10">
          © 2025 CACU. All rights reserved.
        </p>



      </div>
    </footer>
  );
};

export default Footer;
