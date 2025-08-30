import React, { useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'

import img05 from "../assets/img05.jpg"
import img07 from "../assets/img07.jpg"

const Section08 = () => {
  useEffect(() => {
    AOS.init({ duration: 1200, once: true })
  }, [])

  return (
    <section className="w-full p-16 px-6 md:px-12 lg:px-20 mt-5 lg:mt-10 bg-blue-50">
      <div className="flex flex-col-reverse md:flex-row items-center gap-10">
        
        {/* Image Section */}
        <div
          className="w-full md:w-1/2 flex justify-center"
          data-aos="fade-right"
        >
          <img
            src={img07}
            alt="Students"
            className="rounded-2xl shadow-xl object-cover hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Text Section */}
        <div
          className="w-full md:w-1/2 space-y-6"
          data-aos="fade-left"
        >
          <h3 className="text-4xl md:text-5xl lg:text-5xl font-bold text-orange-400">
            What Make Us <span className="text-blue-900">Different?</span>
          </h3>

          <p
            className="text-gray-700 text-base md:text-xl lg:text-2xl leading-relaxed"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            Campus Life
          </p>
          <p
            className="text-gray-700 text-base md:text-xl lg:text-2xl leading-relaxed"
            data-aos="fade-up"
            data-aos-delay="300"
          >
            Perfect Programs
          </p>
          <p
            className="text-gray-700 text-base md:text-xl lg:text-2xl leading-relaxed"
            data-aos="fade-up"
            data-aos-delay="400"
          >
            Classic College Experience
          </p>
          <p
            className="text-gray-700 text-base md:text-xl lg:text-2xl leading-relaxed"
            data-aos="fade-up"
            data-aos-delay="500"
          >
            Hands on Research
          </p>
        </div>

      </div>
    </section>
  )
}

export default Section08
