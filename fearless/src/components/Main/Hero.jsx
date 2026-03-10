import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/all";
import { ScrollTrigger } from "gsap/all";
import ArkSlider from "./ArkSlider";

gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(SplitText);
function Hero() {
  const textRef = useRef(null);
  const statue = useRef(null);
  const mountain = useRef(null);
  useGSAP(() => {
    const text = new SplitText(textRef.current, {
      type: "lines",
    });
    // animation on the text
    gsap.fromTo(
      text.lines,
      {
        y: 200,
      },
      { y: 0, duration: 0.8 },
    );
  //  animation on mountains
  gsap.fromTo(mountain.current,{
    scale:2,
  },{
    scale:1,
    duration:0.5,
    // ease:"power2.in"
  })
  });
  return (
    <div className="h-screen  bg-black">
      
      <div className=" container  h-full relative relative">
        <div ref={textRef} className="text sticky top-0 overflow-hidden text-center pt-10 ">
        <h1 className="font-[font1] lg:text-[15vw] md:text-[15vw]  lg:leading-[15vw] md:leading-[15vw] text-[20vw] sm:text-[18vw] sm:flex sm:items-center sm:justify-center leading-[19.7vw] sm:pt-20 pt-24 md:pt-0 lg:pt-0">
          Fearless Soul
        </h1>
      </div>
      <div className="-mt-32 md:mt-0 lg:mt-0">
        
      <ArkSlider/>
      </div>
       <div className="flex items-center justify-center lg:hidden md:hidden -mt-42 ">
        <button className="bg-white text-black font-[font1] text-3xl px-5 rounded-lg uppercase">Shop</button>
       </div>
      </div>
    </div>
  );
}

export default Hero;
