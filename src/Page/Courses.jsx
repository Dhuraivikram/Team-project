
import React from 'react'
import img02 from "../assets/img02.jpg";
import img03 from "../assets/img03.jpg";

const Courses = () => {
  return (
   

       <div className="w-full  ">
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
             Courses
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





<div className=" grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 lg:gap-10 gap-5 mx-5 md:mx-10 mt-5 lg:mt-14">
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







    
     </div>



  )
}

export default Courses