import React, { useState } from "react";

function Navbar() {
  const [menu, setMenu] = useState(false);

  return (
    <div className="relative z-50">
      <nav className="flex fixed w-full px-5 py-2 text-2xl">

        {/* DESKTOP NAVBAR (UNCHANGED) */}
        <ul className="lg:flex md:flex hidden justify-between w-full gap-5 font-[font6]">
          <li className="cursor-pointer">Home</li>
          <li className="cursor-pointer">Contact</li>
          <li className="cursor-pointer">Pricing</li>
          <li className="cursor-pointer">Shop</li>
        </ul>

        {/* MOBILE MENU BAR */}
        <div className="menuBar relative flex md:hidden lg:hidden items-center justify-between w-full">

          {/* LOGO */}
          <div className="logo z-50">
            <h1 className="font-[font1] text-[17vw] leading-[17vw]">
              FS
            </h1>
          </div>

          {/* HAMBURGER */}
          <div
            onClick={() => setMenu(prev => !prev)}
            className="menu z-50 flex flex-col gap-1 cursor-pointer"
          >
            <div className="bg-white h-1 w-8 rounded-full"></div>
            <div className="bg-white h-1 w-8 rounded-full"></div>
          </div>

          {/* MOBILE MENU */}
          <div
            className={`fixed top-0 left-0 w-full h-screen bg-black/20 backdrop-blur-md flex items-center justify-center transition-all duration-500 ${
              menu ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
            }`}
          >
            <ul className="flex flex-col gap-8 items-center font-[font6] text-[12vw]">
              <li onClick={() => setMenu(false)} className="cursor-pointer">
                Home
              </li>
              <li onClick={() => setMenu(false)} className="cursor-pointer">
                Shop
              </li>
              <li onClick={() => setMenu(false)} className="cursor-pointer">
                Login
              </li>
              <li onClick={() => setMenu(false)} className="cursor-pointer">
                Register
              </li>
            </ul>
          </div>

        </div>
      </nav>
    </div>
  );
}

export default Navbar;