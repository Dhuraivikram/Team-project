
import { Link } from "react-router-dom";

import { useState } from "react";


const navLinks = [
  { id: 1, label: "Home",path:"/" },
  { id: 2, label: "About",path:"/about"},
  { id: 3, label: "Courses",path:"/courses" },
  { id: 4, label: "Services", path:"/services" },
  { id: 5, label: "Contact",path:"/contact" },
];





const Navbar = () => {
  const [open, setOpen] = useState(false);
    const [active, setActive] = useState("Home");

  return (
    <nav className="bg-blue-900 shadow-md fixed top-0 left-0  w-full z-50    ">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 py-4  ">
        <h1 className="text-2xl font-bold lg:font-extrabold text-bl text-blue-300">
          SMART<span className="text-amber-500">EDU</span>
        </h1>

       <ul className="hidden md:flex space-x-6 font-medium text-white">
            {navLinks.map((link) => (
             <li key={link.id}>
              <Link
                to={link.path}
                onClick={() => setActive(link.label)} // ✅ no setOpen(false)
                className={`block px-3 py-2 transition ${
                  active === link.label
                    ? "text-blue-300 border-b-4 border-blue-500"
                    : "text-white"
                } hover:text-blue-400`}
              >
                {link.label}
              </Link>
            </li>
            ))}
          </ul>

        <button
          className="md:hidden text-gray-800"
          onClick={() => setOpen(!open)}
        >
          {open ? "close" : "menu"}
        </button>
      </div>

      
      {open && (



<ul className="md:hidden flex flex-col bg-white shadow-lg p-4 space-y-4 font-medium text-gray-700">
            {navLinks.map((link) => (
             <li key={link.id}>
              <Link
                to={link.path}
                onClick={() => setActive(link.label)} 
                className={`block px-3 py-2 transition ${
                  active === link.label
                    ? "text-blue-500 "
                    : "text-gray-700"
                } hover:text-blue-400`}
              >
                {link.label}
              </Link>
            </li>
            ))}
          </ul>
       
      )}
    </nav>
  );
};

export default Navbar;