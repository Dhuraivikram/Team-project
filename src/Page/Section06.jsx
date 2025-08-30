import React from "react";
import icon01 from "../assets/icon01.png";
import icon02 from "../assets/icon02.png"
import icon03 from "../assets/icon03.png"
import icon04 from "../assets/icon04.png"
import icon05 from "../assets/icon05.png"
import icon06 from "../assets/icon06.png"

export const Section06 = () => {
  return (
    <div>
    <section className="py-14 md:16 lg:py-20">
  <div className="mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8 px-6 text-center">
    
    {/* Card 1 */}
    <div
      className="p-6 border-3 border-blue-100 bg-gray-50 rounded-bl-4xl rounded-se-4xl shadow hover:shadow-xl hover:-translate-y-2 transition duration-300 flex flex-col md:flex-row justify-between items-center gap-4"
      data-aos="flip-up"
      data-aos-delay="100"
      data-aos-duration="1000"
    >
      <img src={icon01} alt="" className="w-20 md:w-28 lg:w-32 hover:scale-110 transition duration-500" />
      <div>
        <h4 className="text-xl font-bold text-blue-900 mb-2 md:text-start">Cloud Library</h4>
        <p className="text-gray-700 md:text-start">
          Morbi eget maximus diam, vel rutrum orci. Curabitur dictum augue sit amet laoreet dignissim.
        </p>
      </div>
    </div>

    {/* Card 2 */}
    <div
      className="p-6 border-3 border-blue-100 bg-gray-50 rounded-bl-4xl rounded-se-4xl shadow hover:shadow-xl hover:-translate-y-2 transition duration-300 flex flex-col md:flex-row justify-between items-center gap-4"
      data-aos="flip-up"
      data-aos-delay="200"
      data-aos-duration="1000"
    >
      <img src={icon02} alt="" className="w-16 md:w-24 lg:w-28 hover:scale-110 transition duration-500" />
      <div>
        <h4 className="text-xl font-bold text-blue-900 mb-2 md:text-start">Certifications</h4>
        <p className="text-gray-700 md:text-start">
          Nunc ut elit tempus, faucibus orci vel, consequat odio. Praesent consectetur dignissim ullamcorper.
        </p>
      </div>
    </div>

    {/* Card 3 */}
    <div
      className="p-6 border-3 border-blue-100 bg-gray-50 rounded-bl-4xl rounded-se-4xl shadow hover:shadow-xl hover:-translate-y-2 transition duration-300 flex flex-col md:flex-row justify-between items-center gap-4"
      data-aos="flip-up"
      data-aos-delay="300"
      data-aos-duration="1000"
    >
      <img src={icon03} alt="" className="w-20 md:w-28 lg:w-32 hover:scale-110 transition duration-500" />
      <div>
        <h4 className="text-xl font-bold text-blue-900 mb-2 md:text-start">Video Lessons</h4>
        <p className="text-gray-700 md:text-start">
          Interdum et malesuada fames ac ante ipsum primis in faucibus. Donec vitae orci ac elit dapibus tincidunt.
        </p>
      </div>
    </div>

    {/* Card 4 */}
    <div
      className="p-6 border-3 border-blue-100 bg-gray-50 rounded-bl-4xl rounded-se-4xl shadow hover:shadow-xl hover:-translate-y-2 transition duration-300 flex flex-col md:flex-row justify-between items-center gap-4"
      data-aos="flip-up"
      data-aos-delay="400"
      data-aos-duration="1000"
    >
      <img src={icon04} alt="" className="w-20 md:w-28 lg:w-32 hover:scale-110 transition duration-500" />
      <div>
        <h4 className="text-xl font-bold text-blue-900 mb-2 md:text-start">Live Classes</h4>
        <p className="text-gray-700 md:text-start">
          Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas.
        </p>
      </div>
    </div>

    {/* Card 5 */}
    <div
      className="p-6 border-3 border-blue-100 bg-gray-50 rounded-bl-4xl rounded-se-4xl shadow hover:shadow-xl hover:-translate-y-2 transition duration-300 flex flex-col md:flex-row justify-between items-center gap-4"
      data-aos="flip-up"
      data-aos-delay="500"
      data-aos-duration="1000"
    >
      <img src={icon05} alt="" className="w-20 md:w-28 lg:w-32 hover:scale-110 transition duration-500" />
      <div>
        <h4 className="text-xl font-bold text-blue-900 mb-2 md:text-start">Expert Tutors</h4>
        <p className="text-gray-700 md:text-start">
          Suspendisse potenti. Integer fringilla lorem at metus efficitur, ut cursus nunc feugiat.
        </p>
      </div>
    </div>

    {/* Card 6 */}
    <div
      className="p-6 border-3 border-blue-100 bg-gray-50 rounded-bl-4xl rounded-se-4xl shadow hover:shadow-xl hover:-translate-y-2 transition duration-300 flex flex-col md:flex-row justify-between items-center gap-4"
      data-aos="flip-up"
      data-aos-delay="600"
      data-aos-duration="1000"
    >
      <img src={icon06} alt="" className="w-20 md:w-28 lg:w-32 hover:scale-110 transition duration-500" />
      <div>
        <h4 className="text-xl font-bold text-blue-900 mb-2 md:text-start">Flexible Learning</h4>
        <p className="text-gray-700 md:text-start">
          Mauris pulvinar, neque ac malesuada sollicitudin, neque justo gravida est, at volutpat erat orci ut mi.
        </p>
      </div>
    </div>

  </div>
</section>

    </div>
  );
};

export default Section06;
