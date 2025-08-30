
import React from 'react'
import img06 from "../assets/img06.jpg";

const Section07 = () => {
  return (
    <section className='w-full bg-blue-950  rounded-ee-[100px] rounded-ss-[100px] '>
    <div className="lg:p-20 p-8 md:p-15 py-30  ">
           <div
             className="relative   flex flex-col justify-center items-center text-center md:rounded-[60px]  shadow-white "
             style={{
               backgroundImage: `linear-gradient(to right, rgba(2,0,36,0.2), rgba(9,9,121,0.2), rgba(0,212,255,0.2)), url(${img06})`,
               backgroundSize: "cover",
               backgroundPosition: "center",
             }}
           >
          
             <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/40 md:rounded-[60px] rounded-xl"></div>
     
            
             <div className="relative z-10 flex flex-col items-center space-y-8 lg:my-26 md:mt-20 mt-0 py-10">
               <div className="space-y-3"
                 data-aos="zoom-in"
      data-aos-delay="100"
      data-aos-duration="1000">
                 <p className="text-white  font-light text-xl md:text-3xl lg:text-6xl">
                  Trusted by Over <span className='font-bold'> 6000+ </span> Students
                 </p>

               </div>
     
               <div className="space-y-6  lg:px-26 "
               data-aos="zoom-in"
                 data-aos-delay="100"
      data-aos-duration="1000">
                 <p className=" text-lg lg:text-2xl  md:text-xl  font-normal text-white  ">
                  We have a fully qualified and very well educated teaching staff, continuous student counseling, and a very effective and enthusiastic student support staff.
                 </p>
                 <button className="bg-amber-500 px-3 py-1 md:px-6 lg:px-10 md:py-2 lg:py-3 rounded-bl-xl rounded-se-xl text-white font-semibold hover:bg-amber-400 transition">
                   Get Started
                 </button>
               </div>
     
             </div>
     
     
     
        </div>
           </div>
</section>
  )
}

export default Section07