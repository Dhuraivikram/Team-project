import React from "react";

import img05 from "../assets/img05.jpg";

const Section02 = () => {
  return (
<section className="w-full py-16 px-6 md:px-12 lg:px-20 bg-blue-50">
  <div className="flex flex-col-reverse md:flex-row items-center gap-10">
    
   
    <div 
      className="w-full md:w-1/2 space-y-6 text-center md:text-left"
      data-aos="fade-right"
      data-aos-duration="1200"
    >
      <h3 className="text-3xl md:text-5xl lg:text-6xl font-bold text-orange-400 leading-snug">
        <span className="text-blue-900">Welcome</span> to Smart Education
      </h3>
      
      <p className="text-gray-700 text-base md:text-lg lg:text-xl leading-relaxed">
        There are coffee shops, sports, restaurants and a multitude of great
        study spots. Whether you are a prospective student or already taking
        classes, feel free to explore and see what makes the campus on the hill
        so special.
      </p>

      <p 
        className="font-semibold text-lg text-blue-900"
        data-aos="fade-up"
        data-aos-delay="200"
      >
        – John S. Hognas, Founder
      </p>
    </div>

   
    <div 
      className="w-full md:w-1/2 flex justify-center"
      data-aos="zoom-in"
      data-aos-duration="1000"
    >
      <img
        src={img05}
        alt="Students"
        className="rounded-2xl shadow-xl object-cover max-h-[400px] md:max-h-[500px] lg:max-h-[600px] 
                   transition-transform duration-500 ease-in-out hover:scale-105"
      />
    </div>
  </div>
</section>

  );
};

export default Section02;
