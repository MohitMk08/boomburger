import { useLayoutEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import bun from "../../assets/images/bun.png";
import lettuce from "../../assets/images/lettuce.png";
import tomato from "../../assets/images/tomato.png";
import cheese from "../../assets/images/cheese.png";
import patty from "../../assets/images/patty.png";

gsap.registerPlugin(ScrollTrigger);

const Reassembly = () => {
  const sectionRef = useRef(null);

  const bunRef = useRef(null);
  const lettuceRef = useRef(null);
  const tomatoRef = useRef(null);
  const cheeseRef = useRef(null);
  const pattyRef = useRef(null);

  const titleRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=2000",
          scrub: 1,
          pin: true,
        },
      });

      tl.to(
        bunRef.current,
        {
          y: 220,
          x: 0,
          scale: 1,
        },
        0,
      );

      tl.to(
        lettuceRef.current,
        {
          x: 0,
          y: 120,
          scale: 1,
        },
        0,
      );

      tl.to(
        tomatoRef.current,
        {
          x: 0,
          y: 70,
          scale: 1,
        },
        0,
      );

      tl.to(
        cheeseRef.current,
        {
          x: 0,
          y: 20,
          scale: 1,
        },
        0,
      );

      tl.to(
        pattyRef.current,
        {
          y: -80,
          scale: 1,
        },
        0,
      );

      tl.to(
        titleRef.current,
        {
          opacity: 1,
          y: 0,
        },
        0.8,
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="reassembly"
      ref={sectionRef}
      className="relative h-[300vh] bg-black"
    >
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        {/* Glow */}

        <div className="absolute h-[500px] w-[500px] rounded-full bg-orange-500/10 blur-[150px]" />

        {/* Heading */}

        <div className="absolute top-20 text-center">
          <h2 className="text-4xl font-black md:text-7xl">REASSEMBLY</h2>

          <p className="mt-4 text-white/60">Watch every layer come together.</p>
        </div>

        {/* Burger Stack Area */}

        <div className="relative h-[600px] w-[400px]">
          {/* Bun */}

          <img
            ref={bunRef}
            src={bun}
            alt="bun"
            className="
              absolute
              left-1/2
              top-0
              w-40
              -translate-x-1/2
            "
          />

          {/* Lettuce */}

          <img
            ref={lettuceRef}
            src={lettuce}
            alt="lettuce"
            className="
              absolute
              left-[-120px]
              top-[150px]
              w-36
            "
          />

          {/* Tomato */}

          <img
            ref={tomatoRef}
            src={tomato}
            alt="tomato"
            className="
              absolute
              right-[-120px]
              top-[150px]
              w-36
            "
          />

          {/* Cheese */}

          <img
            ref={cheeseRef}
            src={cheese}
            alt="cheese"
            className="
              absolute
              left-1/2
              top-[280px]
              w-36
              -translate-x-1/2
            "
          />

          {/* Patty */}

          <img
            ref={pattyRef}
            src={patty}
            alt="patty"
            className="
              absolute
              bottom-0
              left-1/2
              w-40
              -translate-x-1/2
            "
          />
        </div>

        {/* Final Text */}

        <motion.div
          ref={titleRef}
          initial={{
            opacity: 0,
            y: 50,
          }}
          className="
            absolute
            bottom-24
            text-center
          "
        >
          <h3 className="text-3xl font-black md:text-6xl">BOOMBURGER</h3>

          <p className="mt-3 text-white/60">The final flavor equation.</p>
        </motion.div>
      </div>
    </section>
  );
};

export default Reassembly;
