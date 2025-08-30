import React from "react";
import img05 from "../assets/img05.jpg";
import img03 from "../assets/img03.jpg";

const Section03 = () => {
  return (
    <section className="lg:py-16 py-10">
      {/* Title Section */}
      <div
        className="flex flex-col justify-center items-center space-y-4 text-center px-6 md:px-12 lg:px-24"
        data-aos="fade-up"
      >
        <h2 className="text-xl md:text-4xl lg:text-6xl font-normal text-blue-900">
          Our Popular
          <span className="font-bold text-orange-400"> Courses</span>
        </h2>
        <p className="md:text-lg lg:text-xl text-gray-700 max-w-3xl">
          Suspendisse sodales arcu velit, non pretium massa accumsan non. Proin
          accumsan placerat mauris sit amet condimentum. Morbi luctus risus
          tincidunt urna hendrerit mollis.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-10 mx-5 lg:mx-10 mt-10">
        <div
          className="bg-gray-100 rounded-2xl shadow-md 
             transition-all duration-500 ease-in-out 
             hover:shadow-2xl hover:-translate-y-3 
             p-4 flex flex-col"
          data-aos="zoom-in"
        >
          <div className="relative overflow-hidden rounded-2xl">
            <img
              src={img03}
              alt="Digital Marketing Course"
              className="w-full object-cover 
                 transform transition-all duration-500 ease-in-out 
                 hover:scale-110"
            />
            <div
              className="absolute inset-0 bg-black/40 
                 opacity-0 transition-all duration-500 ease-in-out 
                 hover:opacity-70 rounded-2xl"
            ></div>
          </div>
          <div className="mt-6 flex flex-col">
            <h3 className="text-lg md:text-2xl font-semibold text-center">
              Digital Marketing
            </h3>
            <p className="text-amber-400 text-sm text-center font-medium mt-1">
              6 months
            </p>
            <div className="flex items-center justify-between mt-3 text-gray-600 text-sm px-2">
              <span className="flex items-center gap-1">100+ Students</span>
              <span className="flex items-center gap-1 text-yellow-500">
                ⭐ 4.8
              </span>
            </div>
            <button className="mt-6 bg-blue-900 hover:bg-blue-800 text-white py-2 rounded-xl font-medium transition-all duration-300 ease-in-out">
              Enroll Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Section03;
