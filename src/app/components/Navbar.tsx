// import React from 'react';

// const Navbar = () => {
//   return (
//     <div className="bg-white text-zinc-900 h-20 px-11 flex justify-between items-center">
//       <div className="text-5xl font-semibold hover:cursor-pointer">Logo</div>
//       <ul className="flex gap-8">
//         {['Home', 'About', 'Project', 'Contact'].map((item, index) => (
//           <li
//             key={index}
//             className="relative hover:cursor-pointer after:content-[''] after:absolute after:left-0 after:bottom-[-2px] after:h-[2px] after:w-0 after:bg-zinc-900 after:transition-all after:duration-300 hover:after:w-full"
//           >
//             {item}
//           </li>
//         ))}
//       </ul>
//       <div>
//         <button className="bg-green-500 text-white px-7 py-3 rounded-full hover:cursor-pointer active:scale-95 transition transform duration-100">
//           Join Us
//         </button>
//       </div>
//     </div>
//   );
// };

// export default Navbar;


"use client"
import React, { useState } from 'react';
import { Menu, X } from 'lucide-react'; // Icon library (or you can replace with SVGs)

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = ['Home', 'About', 'Project', 'Contact'];

  return (
    <div className="bg-white text-zinc-900 h-20 px-6 sm:px-11 flex justify-between items-center relative">
      {/* Logo */}
      <div className="text-3xl sm:text-5xl font-semibold hover:cursor-pointer">Logo</div>

      {/* Desktop Nav Links */}
      <ul className="hidden sm:flex gap-6 lg:gap-8">
        {navItems.map((item, index) => (
          <li
            key={index}
            className="relative hover:cursor-pointer after:content-[''] after:absolute after:left-0 after:bottom-[-2px] after:h-[2px] after:w-0 after:bg-zinc-900 after:transition-all after:duration-300 hover:after:w-full"
          >
            {item}
          </li>
        ))}
      </ul>

      {/* Desktop Button */}
      <div className="hidden sm:block">
        <button className="bg-green-500 text-white px-5 py-2 lg:px-7 lg:py-3 rounded-full hover:cursor-pointer active:scale-95 transition-transform duration-100">
          Join Us
        </button>
      </div>

      {/* Mobile Menu Toggle Button */}
      <div className="sm:hidden">
        <button onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
  <div className="absolute top-20 left-0 w-full bg-white border-t border-zinc-200 flex flex-col items-center gap-4 py-4 sm:hidden z-50">
    <ul className="flex flex-col items-center gap-4">
      {navItems.map((item, index) => (
        <li
          key={index}
          className="relative text-lg hover:cursor-pointer after:content-[''] after:absolute after:left-0 after:bottom-[-2px] after:h-[2px] after:w-0 after:bg-zinc-900 after:transition-all after:duration-300 hover:after:w-full"
          onClick={() => setIsOpen(false)}
        >
          {item}
        </li>
      ))}
    </ul>
    <button className="bg-green-500 text-white px-6 py-2 rounded-full hover:cursor-pointer active:scale-95 transition-transform duration-100">
      Join Us
    </button>
  </div>
)}

    </div>
  );
};

export default Navbar;
