
import React from 'react'
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";


import img01 from "../assets/img01.jpg";
import img02 from "../assets/img02.jpg";


const Section01 = () => {

  const navigate = useNavigate();
    useEffect(() => {
    AOS.init({
      duration: 1000,   // animation duration
      offset: 120,      // offset (in px) from the original trigger point
      once: true,       // whether animation should happen only once
    });
  }, [])
  return (
     <div className="w-full">
        <div
          className="relative sm:min-h-screen lg:h-[150vh]  md:h-[130vh] flex flex-col justify-center items-center text-center"
          style={{
            backgroundImage: `linear-gradient(to right, rgba(2,0,36,0.8), rgba(9,9,121,0.6), rgba(0,212,255,0.6)),url(${img01})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
       
          <div className="absolute inset-0 "></div>
  
         
         <div className="relative z-10 flex flex-col text-center md:text-left">

  <div
    className="space-y-3 pt-10 md:pt-0"
    data-aos="zoom-in"
    data-aos-duration="1200"
  >
    <p className="text-white font-extrabold text-4xl text-center sm:text-6xl md:text-7xl lg:text-[120px] xl:text-[150px] ">
      Learning
    </p>
    <p
      className="text-white font-extrabold text-3xl text-center sm:text-5xl md:text-7xl lg:text-[120px] xl:text-[150px] "
      data-aos="fade-up"
      data-aos-delay="200"
    >
      Online Courses
    </p>
  </div>
  <div
    className="space-y-6 mt-8"
    data-aos="fade-up"
    data-aos-delay="400"
  >
    <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-semibold text-center text-white">
      High Quality Standards
    </p>

<div className='flex justify-center'>
    <button
     onClick={() => navigate("/courses")}
      className="bg-amber-500 px-4 sm:px-6 lg:px-12 py-2 lg:py-3 rounded-bl-xl  rounded-se-xl 
                 text-white font-semibold hover:bg-amber-400 transition duration-300 shadow-lg"
      data-aos="text-center"
      data-aos-delay="600"
    >
      Learn More
    </button>
    </div>
  </div>
</div>

  
  
  
        <div className="relative grid grid-cols-1 md:grid-cols-4 gap-4  my-5 md:my-0   lg:mt-[100px] md:mt-[140px] mx-6 bg-blue-950 md:rounded-bl-full md:rounded-se-full rounded-xl shadow-lg shadow-white overflow-hidden"
        data-aos="fade-up"
      data-aos-delay="100">
        
          <div className="h-full">
            <img
              src={img02}
              className="h-full w-full object-cover     ps-5 pt-5 md:ps-0 md:pt-0"
              alt="Quality"
            />
          </div>
  
        
          <div className="text-white col-span-2 flex flex-col justify-center  lg:items-start  px-4 py-4 md:px-6 md:py-8 space-y-3">
            <p className="text-xl md:text-2xl lg:text-3xl font-bold">
              High Quality Standards
            </p>
            <p className="text-base md:text-lg lg:text-xl font-normal">
              Innovative design services that bring your creative visions to life.
            </p>
          </div>
  
         
          <div className="flex items-center justify-center sm:px-6 md:px-0  sm:pb-6  md:pb-0 md:pr-4 ">
            <button
             onClick={() => navigate("/contact")}
            className="bg-blue-500  px-4 py-1 mb-3 md:mb-0 md:px-6 lg:px-12 md:py-2 lg:py-3 rounded-bl-xl  rounded-se-xl text-white font-semibold hover:bg-blue-400 transition">
              Get Start
            </button>
          </div>
        </div>
     
        </div>

 </div>
  )
}

export default Section01