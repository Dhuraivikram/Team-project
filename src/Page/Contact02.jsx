import React, { useState, useEffect } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AOS from "aos";
import "aos/dist/aos.css";

const Contact02 = () => {
  const [formdata, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true, offset: 120 });
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post("http://localhost:4040/register", formdata);
      setFormData({ name: "", email: "", phone: "", message: "" });
      toast.success("Message sent successfully 🎉", { position: "top-right" });
    } catch (error) {
      console.error("Error submitting form:", error.message);
      toast.error("Something went wrong ❌", { position: "top-right" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="w-full min-h-screen flex flex-col md:flex-row">
      {/* Left Side - Image */}
      <div
        className="md:w-1/2 w-full h-[250px] md:h-auto"
       
      >
        <img
          src="https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg"
          alt="People working"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right Side - Gradient Background with Centered Card */}
      <div
        className="md:w-1/2 w-full flex items-center justify-center 
                   bg-gradient-to-br from-blue-800 via-blue-900 to-blue-950 px-6 sm:px-10 py-12"
       
      >
        <div
          className="w-full max-w-md bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8"
          data-aos="zoom-in"
          data-aos-delay="300"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-6 text-center">
            Get in Touch
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            {["name", "email", "phone"].map((field, index) => (
              <div
                key={field}
                className="relative"
                data-aos="fade-up"
                data-aos-delay={200 + index * 100}
              >
                <input
                  type={field === "email" ? "email" : field === "phone" ? "tel" : "text"}
                  name={field}
                  value={formdata[field]}
                  onChange={handleChange}
                  placeholder=" "
                  className="peer w-full border-b-2 border-white/60  text-white 
                             placeholder-transparent focus:border-amber-300 focus:outline-none py-4"
                  required={field !== "phone"}
                />
                <label
                  htmlFor={field}
                  className="absolute left-0 -top-3.5 text-white/70 text-sm transition-all 
                  peer-placeholder-shown:top-2 peer-placeholder-shown:text-base peer-placeholder-shown:text-white/60 
                  peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-amber-300"
                >
                  {field.charAt(0).toUpperCase() + field.slice(1)}
                </label>
              </div>
            ))}

            {/* Message */}
            <div
              className="relative"
              data-aos="fade-up"
              data-aos-delay="500"
            >
              <textarea
                name="message"
                value={formdata.message}
                onChange={handleChange}
                placeholder=" "
                rows="4"
                className="peer w-full border-b-2 border-white/60 bg-transparent text-white 
                           placeholder-transparent focus:border-amber-300 focus:outline-none py-2"
              ></textarea>
              <label
                htmlFor="message"
                className="absolute left-0 -top-3.5 text-white/70 text-sm transition-all 
                peer-placeholder-shown:top-2 peer-placeholder-shown:text-base peer-placeholder-shown:text-white/60 
                peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-amber-300"
              >
                Message
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3 rounded-lg font-semibold transition ${
                loading
                  ? "bg-amber-400/60 cursor-not-allowed text-white"
                  : "bg-amber-500 hover:bg-amber-400 text-gray-900 shadow-lg"
              }`}
              data-aos="fade-up"
              data-aos-delay="600"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>

      <ToastContainer />
    </section>
  );
};

export default Contact02;
