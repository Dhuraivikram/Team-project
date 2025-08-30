
import React from 'react'
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import img02 from "../assets/img02.jpg";
import Contact02 from './Contact02';

const Contact = () => {

     useEffect(() => {
    AOS.init({ duration: 1000, once: true, offset: 120 });
  }, []);
   


  return (
    <div>

    <div
        className="relative flex h-[80vh] flex-col justify-center items-center text-center py- "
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
      Contact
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

{/* section02 */}

<div className="bg-[#f1f8fd] relative z-10 py-16 lg:py-20">
  <div className="max-w-6xl mx-auto grid sm:grid-cols-1 md:grid-cols-3 gap-10 text-center px-6">
    
    {/* Card 1 */}
    <div
      data-aos="fade-up"
      data-aos-delay="100"
      className="flex flex-col items-center bg-white rounded-2xl shadow-md p-6 
                 hover:shadow-xl hover:scale-105 transition-transform duration-300 ease-in-out"
    >
      <div className="bg-blue-600 text-white text-3xl w-14 h-14 flex items-center justify-center rounded-full">
        📩
      </div>
      <h3 className="font-bold text-lg mt-4 text-blue-900">Reach Out Easily</h3>
      <p className="text-gray-600 mt-2 max-w-xs">
        Find all the necessary contact details to get in touch with us effortlessly.
      </p>
      <a href="mailto:contact@email.com" className="text-blue-600 font-semibold mt-3">
        contact@email.com
      </a>
      <p className="text-gray-700">+1 583 454 846</p>
    </div>

    {/* Card 2 */}
    <div
      data-aos="fade-up"
      data-aos-delay="200"
      className="flex flex-col items-center bg-white rounded-2xl shadow-md p-6 
                 hover:shadow-xl hover:scale-105 transition-transform duration-300 ease-in-out"
    >
      <div className="bg-green-600 text-white text-3xl w-14 h-14 flex items-center justify-center rounded-full">
        📞
      </div>
      <h3 className="font-bold text-lg mt-4 text-blue-900">General Info</h3>
      <p className="text-gray-600 mt-2 max-w-xs">
        Find answers to common queries and additional information about our services.
      </p>
      <a href="mailto:quote@email.com" className="text-blue-600 font-semibold mt-3">
        quote@email.com
      </a>
      <p className="text-gray-700">+1 693 584 468</p>
    </div>

    {/* Card 3 */}
    <div
      data-aos="fade-up"
      data-aos-delay="300"
      className="flex flex-col items-center bg-white rounded-2xl shadow-md p-6 
                 hover:shadow-xl hover:scale-105 transition-transform duration-300 ease-in-out"
    >
      <div className="bg-purple-600 text-white text-3xl w-14 h-14 flex items-center justify-center rounded-full">
        🌍
      </div>
      <h3 className="font-bold text-lg mt-4 text-blue-900">Who We Are</h3>
      <p className="text-gray-600 mt-2 max-w-xs">
        Learn more about our company, our mission, and our values.
      </p>
      <a href="mailto:info@email.com" className="text-blue-600 font-semibold mt-3">
        info@email.com
      </a>
      <p className="text-gray-700">+1 648 457 468</p>
    </div>

  </div>
</div>




{/* section03 */}

<Contact02/>



{/* section04 */}


<section className="w-full bg-white py-16 px-6 md:px-20">
  <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
    
    {/* Left Side - Contact Info */}
    <div
      className=""
      data-aos="fade-right"
      data-aos-duration="1200"
    >
      <h2 className="text-4xl md:text-5xl font-bold mb-6 text-blue-900">
        Get in <span className="text-amber-500">Touch</span>
      </h2>
      <p className="mb-8 text-gray-800 text-lg leading-relaxed">
        We have world-class, flexible support via live chat, email, and phone. 
        We guarantee that you’ll be able to have any issue resolved within 24 hours.
      </p>

      <p className="mb-4 text-lg text-gray-600">
        <span className="font-bold text-blue-900 ">📍 Address:</span > 125 Sixth Avenue, 12th Floor,
        New York, USA 10013
      </p>
      <p className="mb-4 text-lg text-gray-600">
        <span className="font-bold text-blue-900">✉ Email:</span>{" "}
        <a href="mailto:thesmart@edu.com" className="underline hover:text-blue-600 transition">
          thesmart@edu.com
        </a>
      </p>
      <p className="mb-4 text-lg text-gray-600">
        <span className="font-bold text-blue-900">📞 Phones:</span> +1 352 254 1547 / +1 352 254 1548
      </p>

      {/* Social Links */}
      <div
        className="flex gap-5 mt-6"
        data-aos="zoom-in"
        data-aos-delay="300"
      >
        <a
          href="#"
          className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-500 text-white 
                     text-lg hover:scale-110 transition-transform duration-300"
        >
          F
        </a>
        <a
          href="#"
          className="w-10 h-10 flex items-center justify-center rounded-full bg-sky-400 text-white 
                     text-lg hover:scale-110 transition-transform duration-300"
        >
          T
        </a>
        <a
          href="#"
          className="w-10 h-10 flex items-center justify-center rounded-full bg-red-500 text-white 
                     text-lg hover:scale-110 transition-transform duration-300"
        >
          G
        </a>
      </div>
    </div>

    {/* Right Side - Map */}
    <div
      className="w-full h-[450px]"
      data-aos="fade-left"
      data-aos-duration="1200"
    >
      <iframe
        className="w-full h-full rounded-2xl shadow-xl"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d387144.0075838984!2d-74.25819538929532!3d40.70562593774992!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQyJzIwLjMiTiA3NMKwMTUnNDEuMyJX!5e0!3m2!1sen!2sus!4v1672537842034!5m2!1sen!2sus"
        allowFullScreen=""
        loading="lazy"
        title="Google Map"
      ></iframe>
    </div>
  </div>
</section>










    </div>
  )
}

export default Contact