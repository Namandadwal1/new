import React, { useEffect, useRef } from "react";
import gsap from "gsap";

function ArkSlider() {
  const slideWidth = 200;
  const slideHeight = 275;
  const slideGap = window.innerWidth < 768 ? 220 : 100;
  const slideCount = 9;
  const arcDepth = 200;
  const centerLift = 100;
  const scrollLerp = 0.05;

  const images = Array.from(
    { length: slideCount },
    (_, i) => `/images/arc/${i + 1}.png`,
  );

  const sliderRef = useRef(null);

  const trackWidth = slideCount * slideGap;

  let windowWidth = window.innerWidth;
  let windowHeight = window.innerHeight;
  let windowCenterX = windowWidth / 2;
  let arcBaselineY = windowHeight * 0.4;

  const isMobile = window.innerWidth<768;

  useEffect(() => {
const slideElements = sliderRef.current.querySelectorAll(".slide");
    function computeSlideTransform(slideIndex, scrollOffset) {
      let wrappedOffsetX =
        (((slideIndex * slideGap - scrollOffset) % trackWidth) + trackWidth) %
        trackWidth;

      if (wrappedOffsetX > trackWidth / 2) wrappedOffsetX -= trackWidth;

      const slideCenterX = windowCenterX + wrappedOffsetX;
      if(isMobile){
        return {
      x: slideCenterX - slideWidth / 2,
      y: windowHeight / 2 - slideHeight / 2,
      width: slideWidth,
      height: slideHeight,
      zIndex: 1
    };
      }
      const normalizedDist =
        (slideCenterX - windowCenterX) / (windowWidth * 0.5);

      const absDist = Math.min(Math.abs(normalizedDist), 1.3);

      const scaleFactor = Math.max(1 - absDist * 0.8, 0.25);

      const scaledWidth = slideWidth * scaleFactor;
      const scaledHeight = slideHeight * scaleFactor;

      const clampedDist = Math.min(absDist, 1);

      const arcDropY = (1 - Math.cos(clampedDist * Math.PI)) * 0.5 * arcDepth;

      const centerLiftY = Math.max(1 - absDist * 2, 0) * centerLift;

      return {
        x: slideCenterX - scaledWidth / 2,
        y: arcBaselineY - scaledHeight / 2 + arcDropY - centerLiftY,
        width: scaledWidth,
        height: scaledHeight,
        zIndex: Math.round((1 - absDist) * 100),
        distanceFromCenter: Math.abs(wrappedOffsetX),
      };
    }

    function layoutSlides(scrollOffset) {
      slideElements.forEach((sliderRef, i) => {
        const { x, y, width, height, zIndex } = computeSlideTransform(
          i,
          scrollOffset,
        );

        gsap.set(sliderRef, { x, y, width, height, zIndex });
      });
    }
    layoutSlides(0);

    let scrollTarget = 0;
    let scrollCurrent = 0;

 // MOBILE TOUCH SUPPORT
    let startX = 0;

    sliderRef.current.addEventListener("touchstart", (e) => {
      startX = e.touches[0].clientX;
    });

    sliderRef.current.addEventListener("touchmove", (e) => {
      const delta = startX - e.touches[0].clientX;
      scrollTarget += delta * 0.5;
    });
    sliderRef.current.addEventListener(
      "wheel",
      (e) => {
        e.preventDefault();
        scrollTarget += e.deltaY * 0.5;
      },
      { passive: false },
    );
    function animate() {
      scrollCurrent += (scrollTarget - scrollCurrent) * scrollLerp;

      layoutSlides(scrollCurrent);

      requestAnimationFrame(animate);
    }

    animate();
    // WINDOW RESIZE
    window.addEventListener("resize", () => {
      windowWidth = window.innerWidth;
      windowHeight = window.innerHeight;

      windowCenterX = windowWidth / 2;
      arcBaselineY = windowHeight * 0.4;
    });
  }, []);

  return (
    <div ref={sliderRef} className="images relative  overflow-hidden h-screen w-full">
    {images.map((image, index) => (
      <div
        key={index}
        className="slide absolute  rounded-lg"
        style={{ width: "200px", height: "275px" }}
      >
        <img
          className="h-full w-full object-cover rounded-lg"
          src={image}
          alt=""
        />
      </div>
    ))}
  </div>
  );
}

export default ArkSlider;
