import React, { useState } from "react";

function Navbar() {
  const [menu, setMenu] = useState(false);

  return (
    <div className="relative z-50 d">
      <nav className="flex  fixed w-full px-5 py-2 text-2xl">
        <ul className="lg:flex md:flex hidden justify-between w-full gap-5 font-[font6]">
          <li className="cursor-pointer">Home</li>
          <li className="cursor-pointer">Contact</li>
          <li className="cursor-pointer">Pricing</li>
          <li className="cursor-pointer">Shop</li>
        </ul>
        <div className="menuBar relative flex md:hidden lg:hidden items-center justify-between w-full ">
          <div className="logo">
            <h1 className="font-[font1] text-[17vw] md:text-[15vw] leading-[17vw] md:leading-[15vw]">
              FS
            </h1>
          </div>
          <div
            onClick={() => {
              setMenu(prev => 
                !prev
              );
            }}
            className="menu flex flex-col gap-1"
          >
            <div className="bg-white h-1 w-8 rounded-full"></div>
            <div className="bg-white h-1 w-8 rounded-full"></div>
          </div>
          {menu && (
            <div className="bg-black/10 backdrop-blur-md h-[98vh] absolute top-16  w-full flex items-center justify-center ">
              <ul className="flex flex-col gap-5 items-center font-[font6] text-[10vw]">
                <li>Home</li>
                <li>Shop</li>
                <li>Login</li>
                <li>Register</li>
              </ul>
            </div>
          )}
        </div>
      </nav>
    </div>
  );
}

export default Navbar;
