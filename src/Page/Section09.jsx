import React, { useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import img03 from "../assets/img03.jpg";

const Section09 = () => {
  useEffect(() => {
    AOS.init({ duration: 1200, once: true });
  }, []);

  return (
    <div>
      {/* Heading */}
      <div
        className="flex flex-col justify-center items-center space-y-4 lg:py-10 py-5"
        data-aos="fade-down"
      >
        <div className="text-xl md:text-4xl lg:text-6xl font-normal text-blue-900">
          News & <span className="font-bold text-orange-400">Courses</span>
        </div>
        <div
          className="md:text-lg lg:text-xl lg:px-30 md:px-22 px-15 text-center text-gray-700"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          Suspendisse sodales arcu velit, non pretium massa accumsan non. Proin
          accumsan placerat mauris sit amet condimentum. Morbi luctus risus
          tincidunt urna hendrerit mollis.
        </div>
      </div>

      {/* Content Section */}
      <section className="w-full px-6 md:px-12 lg:px-20 mt-5 lg:mt-5">
        <div className="flex flex-col-reverse md:flex-row items-center gap-10">
          
          {/* Left Side - News Cards */}
          <div className="w-full md:w-1/2 space-y-5">
            
            <div
              className="bg-gradient-to-r from-blue-950 to-blue-400 rounded-2xl shadow p-6 hover:shadow-2xl transition-transform hover:scale-105 duration-500"
              data-aos="fade-right"
            >
              <h4 className="text-lg font-bold text-white mb-2">
                Why Students Love Studying
              </h4>
              <p className="text-gray-100 mb-3">Sep 12, 2025</p>
              <a href="#" className="text-orange-300 font-semibold">Read More</a>
            </div>

            <div
              className="bg-gradient-to-r from-blue-950 to-blue-400 rounded-2xl shadow p-6 hover:shadow-2xl transition-transform hover:scale-105 duration-500"
              data-aos="fade-right"
              data-aos-delay="200"
            >
              <h4 className="text-lg font-bold text-white mb-2">
                New Courses for 2025
              </h4>
              <p className="text-gray-100 mb-3">Sep 12, 2025</p>
              <a href="#" className="text-orange-300 font-semibold">Read More</a>
            </div>

            <div
              className="bg-gradient-to-r from-blue-950 to-blue-400 rounded-2xl shadow p-6 hover:shadow-2xl transition-transform hover:scale-105 duration-500"
              data-aos="fade-right"
              data-aos-delay="400"
            >
              <h4 className="text-lg font-bold text-white mb-2">
                Boost Your Teamworking Skills
              </h4>
              <p className="text-gray-100 mb-3">Sep 12, 2025</p>
              <a href="#" className="text-orange-300 font-semibold">Read More</a>
            </div>

            <div
              className="bg-gradient-to-r from-blue-950 to-blue-400 rounded-2xl shadow p-6 hover:shadow-2xl transition-transform hover:scale-105 duration-500"
              data-aos="fade-right"
              data-aos-delay="600"
            >
              <h4 className="text-lg font-bold text-white mb-2">Master Class</h4>
              <p className="text-gray-100 mb-3">Sep 12, 2025</p>
              <a href="#" className="text-orange-300 font-semibold">Read More</a>
            </div>

          </div>

          {/* Right Side - Image */}
          <div
            className="w-full md:w-1/2 flex justify-center"
            data-aos="fade-left"
          >
            <img
              src={img03}
              alt="Students"
              className="rounded-2xl shadow-xl object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>

        </div>
      </section>
    </div>
  )
}

export default Section09
