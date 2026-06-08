import { useState } from "react";
import { navLinks } from "../../Constants/navLinks";
import ResponsiveMenu from "./ResponsiveMenu";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

import { HiMenuAlt3, HiX } from "react-icons/hi";
import logo from "../../assets/logo.jpg";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* NAVBAR */}
      <nav className="sticky top-5 z-50 bg-black text-white h-18">
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">

          {/* LEFT */}
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#050D1F]">
                        <img
                            src={logo}
                            alt="Logo"
                            className="h-8 w-8 object-contain"
                        />
                    </div>
            <h1 className="text-xl font-bold">SIRISH</h1>
          </div>

          {/* CENTER */}
          <ul className="hidden md:flex gap-8">
            {navLinks.map((item) => (
              <li key={item.id}>
                <a href={item.link} className="hover:text-blue-500">
                  {item.name}
                </a>
              </li>
            ))}
          </ul>

          {/* RIGHT */}
          <div className="hidden md:flex items-center gap-4">
            <FaFacebookF className="hover:text-blue-500 cursor-pointer" />
            <FaInstagram className="hover:text-pink-500 cursor-pointer" />
            <FaLinkedinIn className="hover:text-blue-400 cursor-pointer" />

            <button className="bg-blue-600 px-4 py-2 rounded-full hover:bg-blue-700">
              Hire Me
            </button>
          </div>

          {/* MOBILE */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <HiX size={28} /> : <HiMenuAlt3 size={28} />}
            </button>
          </div>
        </div>
      </nav>

      <ResponsiveMenu isOpen={isOpen} />

      
    </>
  );
};

export default Navbar;