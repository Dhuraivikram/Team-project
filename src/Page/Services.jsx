
import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import img01 from "../assets/img01.jpg";
import img02 from "../assets/img02.jpg";
import img03 from "../assets/img03.jpg";
import img07 from "../assets/img07.jpg";

const Services = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div className="w-full">


      {/* Page Header */}
      
      <div
        className="relative flex h-[80vh] flex-col justify-center items-center text-center "
        style={{
          backgroundImage: `linear-gradient(to right, rgba(2,0,36,0.8), rgba(9,9,121,0.6), rgba(0,212,255,0.6)), url(${img02})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          borderBottomLeftRadius: "100% 25%",
          borderBottomRightRadius: "100% 25%",
        }}
      >
        <div className="absolute inset-0 "></div>

    <div className="relative z-10 flex flex-col text-center md:text-left">
          <div
            className="space-y-3 pt-10 md:pt-0"
            data-aos="zoom-in"
            data-aos-duration="1200"
          >
            <p className="text-white font-extrabold text-4xl sm:text-6xl md:text-7xl lg:text-[120px] xl:text-[150px] ">
              Services
            </p>
          </div>

          <div
            className="space-y-6 mt-6 md:mt-10"
            data-aos="fade-up"
            data-aos-delay="300"
            data-aos-duration="1000"
          >
            <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold text-white text-center">
              High Quality Standards
            </p>
          </div>
        </div>
      </div>




      {/* Services Cards */}
      <section className="py-16 px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div
            className="bg-white rounded-2xl shadow-md overflow-hidden transition-all duration-500 ease-in-out hover:-translate-y-2 hover:shadow-xl"
            data-aos="fade-up"
          >
            <img src={img01} alt="Online Courses" className="w-full h-56 object-cover" />
            <div className="p-6 text-center">
              <h3 className="text-xl font-semibold text-blue-900">Online Courses</h3>
              <p className="text-gray-600 mt-2 text-sm">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div
            className="bg-white rounded-2xl shadow-md overflow-hidden transition-all duration-500 ease-in-out hover:-translate-y-2 hover:shadow-xl"
            data-aos="fade-up"
            data-aos-delay="150"
          >
            <img src={img02} alt="Innovative Learning" className="w-full h-56 object-cover" />
            <div className="p-6 text-center">
              <h3 className="text-xl font-semibold text-blue-900">Innovative Learning</h3>
              <p className="text-gray-600 mt-2 text-sm">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div
            className="bg-white rounded-2xl shadow-md overflow-hidden transition-all duration-500 ease-in-out hover:-translate-y-2 hover:shadow-xl"
            data-aos="fade-up"
            data-aos-delay="300"
          >
            <img src={img03} alt="Help & Support" className="w-full h-56 object-cover" />
            <div className="p-6 text-center">
              <h3 className="text-xl font-semibold text-blue-900">Help & Support</h3>
              <p className="text-gray-600 mt-2 text-sm">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-16 px-6 md:px-12 lg:px-20 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <div data-aos="fade-right">
          <img src={img07} alt="How it Works" className="rounded-2xl shadow-md" />
        </div>
        <div data-aos="fade-left" className="space-y-6">
          <h2 className="text-4xl   lg:text-6xl  font-bold text-blue-900">
            How it <span className="text-orange-500">Works?</span>
          </h2>
          <ul className="space-y-5 text-gray-600">
            <li>
              <span className="font-semibold">Register in 30 seconds</span> – quick and
              easy signup.
            </li>
            <li>
              <span className="font-semibold">Choose Your Perfect Course</span> – explore
              curated programs.
            </li>
            <li>
              <span className="font-semibold">Learn When You Want</span> – flexible and
              self-paced.
            </li>
          </ul>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-16 px-6 md:px-12 lg:px-20 bg-gray-50 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-10">
          Choose <span className="text-orange-500">Your Plan</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Plan 1 */}
          <div
            className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-500 ease-in-out hover:-translate-y-2 p-8"
            data-aos="zoom-in"
          >
            <h3 className="text-xl font-semibold text-blue-900">Beginner Package</h3>
            <p className="text-3xl font-bold text-orange-500 my-4">
              $129.90 <span className="text-base">/month</span>
            </p>
            <ul className="text-gray-600 text-sm space-y-2 mb-6">
              <li>✔ English Learning Course</li>
              <li>✔ Strategy Course</li>
              <li>✔ Interior Design</li>
            </ul>
            <button className="bg-blue-900 hover:bg-blue-800 text-white py-2 px-6 rounded-xl font-medium transition-all">
              Select Plan
            </button>
          </div>

          {/* Plan 2 */}
          <div
            className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-500 ease-in-out hover:-translate-y-2 p-8"
            data-aos="zoom-in"
            data-aos-delay="150"
          >
            <h3 className="text-xl font-semibold text-blue-900">Business Package</h3>
            <p className="text-3xl font-bold text-orange-500 my-4">
              $229.90 <span className="text-base">/month</span>
            </p>
            <ul className="text-gray-600 text-sm space-y-2 mb-6">
              <li>✔ English Learning Course</li>
              <li>✔ Strategy Course</li>
              <li>✔ Interior Design</li>
            </ul>
            <button className="bg-blue-900 hover:bg-blue-800 text-white py-2 px-6 rounded-xl font-medium transition-all">
              Select Plan
            </button>
          </div>

          {/* Plan 3 */}
          <div
            className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-500 ease-in-out hover:-translate-y-2 p-8"
            data-aos="zoom-in"
            data-aos-delay="300"
          >
            <h3 className="text-xl font-semibold text-blue-900">Ultimate Package</h3>
            <p className="text-3xl font-bold text-orange-500 my-4">
              $329.90 <span className="text-base">/month</span>
            </p>
            <ul className="text-gray-600 text-sm space-y-2 mb-6">
              <li>✔ English Learning Course</li>
              <li>✔ Strategy Course</li>
              <li>✔ Interior Design</li>
            </ul>
            <button className="bg-blue-900 hover:bg-blue-800 text-white py-2 px-6 rounded-xl font-medium transition-all">
              Select Plan
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;






























