import { motion } from "framer-motion";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Aboutcounter from "./Aboutcounter";

import img01 from "../assets/img01.jpg";
import img02 from "../assets/img02.jpg";
import img04 from "../assets/img04.jpg";
import icon01 from "../assets/icon01.png";
import icon02 from "../assets/icon02.png";
import icon03 from "../assets/icon03.png";
import icon04 from "../assets/icon04.png";
import icon05 from "../assets/icon05.png";
import icon06 from "../assets/icon05.png";



const About = () => {
  // Animation Variants
  const fadeUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 1 } },
  };

  const slideInLeft = {
    hidden: { opacity: 0, x: -100 },
    visible: { opacity: 1, x: 0, transition: { duration: 1 } },
  };

  const slideInRight = {
    hidden: { opacity: 0, x: 100 },
    visible: { opacity: 1, x: 0, transition: { duration: 1 } },
  };

  const zoomIn = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: { scale: 1, opacity: 1, transition: { duration: 1 } },
  };

  useEffect(() => {
    AOS.init({
      duration: 1000, // animation speed (ms)
      easing: "ease-in-out", // smooth effect
      once: true, // animate only once
    });
  }, []);

  return (
    <>
      <div>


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
              About as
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





        {/* Main Content Section */}
       <section className="w-full px-4 sm:px-6 lg:px-12 py-15 lg:py-20 bg-gray-50">
  <div className="grid md:grid-cols-2 gap-10 items-center w-full">
    
    {/* Left Side - Images */}
    <motion.div
      initial="hidden"
      whileInView="visible"
      variants={slideInLeft}
      viewport={{ once: true }}
      className="flex flex-col md:flex-row gap-6 w-full"
    >
      {/* Image 1 */}
      <motion.div
        variants={zoomIn}
        className="relative overflow-hidden rounded-2xl shadow-lg transition-transform duration-500 hover:scale-105 hover:shadow-2xl w-full "
      >
        <img
          src={img02}
          alt="Team walking"
          className="w-full h-72 sm:h-96 md:h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
      </motion.div>

      {/* Image 2 */}
      
    </motion.div>

    {/* Right Side - Content */}
    <motion.div
      initial="hidden"
      whileInView="visible"
      variants={slideInRight}
      viewport={{ once: true }}
      className="w-full"
    >
      <p className="text-blue-500 font-semibold text-lg sm:text-xl">What we do</p>
      <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900  mt-2">
        Discover more about our work
      </h2>
      <p className="mt-6 text-gray-700 text-lg sm:text-xl leading-normal">
        Our team is committed to delivering high-quality services tailored to your needs. 
        With years of experience and a passion for excellence, we focus on creating 
        solutions that truly make a difference. We believe in building strong 
        relationships based on trust and clear communication.
      </p>

      {/* Progress Bars */}
      <div className="mt-8 space-y-6">
        <div>
          <p className="font-semibold text-lg sm:text-xl">High Quality Standards</p>
          <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "90%" }}
              transition={{ duration: 2 }}
              viewport={{ once: true }}
              className="h-4 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400"
            />
          </div>
        </div>

        <div>
          <p className="font-semibold text-lg sm:text-xl">Attention To Detail</p>
          <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "95%" }}
              transition={{ duration: 2 }}
              viewport={{ once: true }}
              className="h-4 rounded-full bg-gradient-to-r from-blue-700 to-blue-400"
            />
          </div>
        </div>

        <div>
          <p className="font-semibold text-lg sm:text-xl">Premium Experience</p>
          <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "75%" }}
              transition={{ duration: 2 }}
              viewport={{ once: true }}
              className="h-4 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500"
            />
          </div>
        </div>
      </div>
    </motion.div>
  </div>
</section>



        {/* section02 */}

        <div className="bg-[#f1f8fd] relative z-10 py-16">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3  gap-10 text-center">
            {/* Card 1 */}
            <div
              className="flex flex-col items-center bg-white shadow-lg rounded-2xl  py-4 transition transform hover:scale-105 hover:shadow-2xl"
              data-aos="slide-up"
            >
              <div>
                <img className="w-25" src={icon01} alt="cloud" />
              </div>
              <div>
                <h3 className="font-bold text-lg mt-4">Cloud Library</h3>
                <p className="text-gray-600 mt-2 max-w-xs">
                Morbi eget maximus diam, vel rutrum orci. Curabitur dictum augue sit amet laoreet dignissim. Etiam feugiat nisl est.
                </p>
              </div>
            </div>

            {/* Card 2 */}

            <div
              className="flex flex-col items-center bg-white shadow-lg rounded-2xl  py-4 transition transform hover:scale-105 hover:shadow-2xl"
              data-aos="slide-up"
              data-aos-delay="200"
            >
              <img className="w-25" src={icon02} alt="cloud" />
              <h3 className="font-bold text-lg mt-4">Certifications</h3>
              <p className="text-gray-600 mt-2 max-w-xs">
               Nunc ut elit tempus, faucibus orci vel, consequat odio. Praesent consectetur dignissim ullamcorper.
              </p>
            </div>

            {/* Card 3 */}
            <div
              className="flex flex-col items-center bg-white shadow-lg rounded-2xl  py-4 transition transform hover:scale-105 hover:shadow-2xl"
              data-aos="fade-right"
              data-aos-delay="400"
            >
              <img className="w-25" src={icon03} alt="cloud" />
              <h3 className="font-bold text-lg mt-4">Video Lessons</h3>
              <p className="text-gray-600 mt-2 max-w-xs">
                Interdum et malesuada fames ac ante ipsum primis in faucibus. Donec vitae orci ac elit dapibus tincidunt.
              </p>
            </div>

            {/* Card 4 */}
            <div
              className="flex flex-col items-center bg-white shadow-lg rounded-2xl  py-4 transition transform hover:scale-105 hover:shadow-2xl"
              data-aos="slide-up"
              data-aos-delay="600"
            >
              <img className="w-25" src={icon04} alt="cloud" />
              <h3 className="font-bold text-lg mt-4">Train Your Brain</h3>
              <p className="text-gray-600 mt-2 max-w-xs">
              Morbi eget maximus diam, vel rutrum orci. Curabitur dictum augue sit amet laoreet dignissim. Etiam feugiat nisl est.
              </p>
            </div>

            {/* Card 5 */}
            <div
              className="flex flex-col items-center bg-white shadow-lg rounded-2xl  py-4 transition transform hover:scale-105 hover:shadow-2xl"
              data-aos="zoom-in-up"
              data-aos-delay="800"
            >
              <img className="w-25" src={icon05} alt="cloud" />
              <h3 className="font-bold text-lg mt-4">Master the Skils</h3>
              <p className="text-gray-600 mt-2 max-w-xs">
               Nunc ut elit tempus, faucibus orci vel, consequat odio. Praesent consectetur dignissim ullamcorper.
              </p>
            </div>

            {/* Card 6 */}
            <div
              className="flex flex-col items-center bg-white shadow-lg rounded-2xl  py-4 transition transform hover:scale-105 hover:shadow-2xl "
              data-aos="fade-left"
              data-aos-delay="1000"
            >
              <img className="w-25" src={icon06} alt="cloud" />
              <h3 className="font-bold text-lg mt-4">Graduate the Best</h3>
              <p className="text-gray-600 mt-2 max-w-xs">
              Interdum et malesuada fames ac ante ipsum primis in faucibus. Donec vitae orci ac elit dapibus tincidunt.
              </p>
            </div>
          </div>
        </div>

        {/* section03 */}

        <Aboutcounter />
      </div>
    </>
  );
};

export default About;
