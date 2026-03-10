import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger, SplitText } from "gsap/all";

gsap.registerPlugin(ScrollTrigger, SplitText);

function Story() {
  const paraRef = useRef(null);
  const h1Ref = useRef(null);
  const h2Ref = useRef(null);
  const h3Ref = useRef(null);
  const h4Ref = useRef(null);

  useGSAP(() => {
    const split = new SplitText(paraRef.current, { type: "lines" });

    const h1split = new SplitText(h1Ref.current, { type: "words" });
    const h2split = new SplitText(h2Ref.current, { type: "words" });
    const h3split = new SplitText(h3Ref.current, { type: "words" });
    const h4split = new SplitText(h4Ref.current, { type: "words" });

    gsap.fromTo(
      split.lines,
      {
        opacity: 0,
        filter: "blur(20px)",
      },
      {
        opacity: 1,
        filter: "blur(0px)",
        stagger: 0.09,
        duration: 1,
        scrollTrigger: {
          trigger: paraRef.current,
          start: "top 70%",
          end: "bottom 50%",
          scrub: true,
        },
      }
    );

    const headings = [
      { el: h1split.words, trigger: h1Ref.current, start: "top 70%", end: "top 45%" },
      { el: h2split.words, trigger: h2Ref.current, start: "top 60%", end: "top 35%" },
      { el: h3split.words, trigger: h3Ref.current, start: "top 50%", end: "top 25%" },
      { el: h4split.words, trigger: h4Ref.current, start: "top 40%", end: "top 20%" },
    ];

    headings.forEach((item) => {
      gsap.fromTo(
        item.el,
        { y: 200 },
        {
          y: 0,
          stagger: 0.05,
          scrollTrigger: {
            trigger: item.trigger,
            start: item.start,
            end: item.end,
            scrub: true,
          },
        }
      );
    });
  }, []);

  return (
    <div className="flex flex-col items-center relative justify-center w-full">
      {/* Story paragraph */}
      <p
        ref={paraRef}
        className="font-[font6] sticky top-0 h-screen flex items-center justify-center w-[90%] md:w-[70%] lg:w-1/2 text-center text-[5vw] md:text-[3vw] lg:text-[2vw] leading-relaxed"
      >
        Every great brand begins with a vision. Ours started with the belief
        that clothing should express confidence and individuality. Each piece
        we create blends modern design with comfort and quality, so you can
        wear not just fashion, but a statement.
      </p>

      {/* Owner section */}
      <div className="h-screen w-full px-4 md:px-8 lg:px-0">
        <div className="h-full w-full relative bg-red-600 rounded-t-[40px] py-16 md:py-20">
          <div className="flex flex-col md:flex-row items-center md:items-start justify-between text-black font-[font5] gap-10 md:gap-0 px-4 md:px-10">

            {/* Left Side */}
            <div className="flex flex-col gap-5 items-center md:items-start">
              <h1
                ref={h1Ref}
                className="text-[12vw] md:text-[8vw] lg:text-[7vw] leading-[12vw] md:leading-[8vw] lg:leading-[7vw] overflow-hidden text-center bg-black rounded-full text-red-600 px-6 md:px-8"
              >
                Meet With
              </h1>

              <h2
                ref={h2Ref}
                className="text-[12vw] md:text-[8vw] lg:text-[7vw] leading-[12vw] md:leading-[8vw] lg:leading-[7vw] overflow-hidden text-center bg-black rounded-full text-red-600 px-6 md:px-8"
              >
                Owner
              </h2>
            </div>

            {/* Right Side */}
            <div className="flex flex-col gap-5 items-center md:items-end">
              <h3
                ref={h3Ref}
                className="text-[12vw] md:text-[8vw] lg:text-[7vw] leading-[12vw] md:leading-[8vw] lg:leading-[7vw] overflow-hidden text-center bg-black rounded-full text-red-600 px-6 md:px-8"
              >
                Naman
              </h3>

              <h4
                ref={h4Ref}
                className="text-[12vw] md:text-[8vw] lg:text-[7vw] leading-[12vw] md:leading-[8vw] lg:leading-[7vw] overflow-hidden text-center bg-black rounded-full text-red-600 px-6 md:px-8"
              >
                Dadwal
              </h4>
            </div>
          </div>

          {/* Image */}
          <img
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[99%]   z-10"
            src="/images/Nannu.png"
            alt="Owner"
          />
        </div>
      </div>
    </div>
  );
}

export default Story;