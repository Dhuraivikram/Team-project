
import React from 'react'

const Footer = () => {
  return (
     <footer className="bg-blue-950 text-white pt-16 pb-8 mt-16">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
        
    
        <div>
          <h2 className="text-2xl font-bold mb-4">EDUCATION</h2>
          <p className="text-gray-300 text-sm leading-relaxed">
            Inspiring success through high-quality education, experienced
            teachers, and innovative programs designed to shape future leaders.
          </p>
        </div>

       
        <div>
          <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-gray-300">
            <li><a href="#" className="hover:text-amber-400 transition">Home</a></li>
            <li><a href="#" className="hover:text-amber-400 transition">About</a></li>
            <li><a href="#" className="hover:text-amber-400 transition">Courses</a></li>
            <li><a href="#" className="hover:text-amber-400 transition">Blog</a></li>
            <li><a href="#" className="hover:text-amber-400 transition">Contact</a></li>
          </ul>
        </div>

 
        <div>
          <h3 className="text-xl font-semibold mb-4">Contact Us</h3>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li>📍 123 Education Street, City, Country</li>
            <li>📞 +91 98765 43210</li>
            <li>✉️ info@education.com</li>
          </ul>
        </div>

       
        <div>
          <h3 className="text-xl font-semibold mb-4">Follow Us</h3>
          <div className="flex flex-col gap-4 text-gray-300 text-xl">
            <a href="#" className="hover:text-amber-400 transition">Facebook </a>
            <a href="#" className="hover:text-amber-400 transition">FaTwitter</a>
            <a href="#" className="hover:text-amber-400 transition">FaInstagram </a>
            <a href="#" className="hover:text-amber-400 transition">FaLinkedin</a>
          </div>
        </div>
      </div>

     
      <div className="mt-10 border-t border-gray-700 pt-6 text-center text-gray-400 text-sm">
         {new Date().getFullYear()} EDUCATION. All Rights Reserved.
      </div>
    </footer>
  )
}

export default Footer