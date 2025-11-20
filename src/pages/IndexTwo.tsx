import React from 'react'
import chart from '../assets/features/ChartPie.png'
import chart2 from '../assets/features/ChartPie2.png'
import BusinessTools from '@/components/BusinessTools'

const IndexTwo = () => {
  return (
    <div>
  <section className="w-full flex justify-center mt-10">
    <div className="relative bg-[#5C40FF] w-[1282px] rounded-[20px] px-8 py-24">

      {/* Track Sales Floating Tag */}
      <div className="absolute top-6 left-20 animate-floatSlow">
        <div className="bg-[#FFE7C8] rotate-6 px-5 py-3 rounded-lg shadow-md flex items-center gap-2 text-[#383838]">
          <img src={chart} alt="" />
          <span className="font-medium text-lg">Track Sales</span>
        </div>
      </div>

      {/* Manage Inventory Floating Tag */}
      <div className="absolute bottom-10 right-20 animate-floatSlow2">
        <div className="bg-[#D9F9C8] -rotate-6 px-5 py-3 rounded-lg shadow-md flex items-center gap-2 text-[#383838]">
          <img src={chart2} alt="" />
          <span className="font-medium text-lg">Manage Inventories</span>
        </div>
      </div>

      {/* MAIN TEXT */}
      <div className="text-center text-white">
        <h2 className="text-6xl font-extrabold leading-[72px] max-md:text-[40px] max-md:leading-[50px]">
          Running A Business Shouldn’t Feel <br /> This Hard.
        </h2>

        <p className="text-xl leading-8 mt-6 max-w-[900px] mx-auto opacity-90">
          Cacu is built with powerful features you need to help you manage and 
          grow your business efficiently. Create invoices, track sales & expenses, 
          manage inventory, and unlock credits with professional reports all in one 
          solution for your business.
        </p>
      </div>


    </div>
    
  </section>

      {/* BUTTON CENTERED */}
      <div className="flex justify-center mt-10">
        <button className="flex justify-center items-center w-[500px] min-h-[83px] bg-[#242424] 
        text-white text-xl rounded-[18px] hover:bg-[#1a1a1a] transition-colors animate-zoomPulse">
          Get Started Now
        </button>
      </div>



  </div>
  )
}

export default IndexTwo