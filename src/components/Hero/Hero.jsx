import { motion } from "framer-motion";
import heroVideo from "../../assets/burger.mp4";

const Hero = () => {
  return (
    <section className="relative min-h-[110vh] overflow-hidden">
      {/* Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src={heroVideo} type="video/mp4" />
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/65" />

      {/* Glow */}
      <div
        className="
          absolute
          left-1/2
          top-1/2
          h-[400px]
          w-[400px]
          md:h-[600px]
          md:w-[600px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-orange-500/20
          blur-[120px]
        "
      />

      {/* Content */}
      <div
        className="
    relative
    z-10
    flex
    min-h-screen
    items-center
    justify-center
    px-6
    py-24
    md:py-26
  "
      >
        <div className="max-w-4xl text-center pt-16 md:pt-4">
          <motion.span
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="
              block
              uppercase
              tracking-[0.4em]
              text-orange-400
              text-xs
              sm:text-sm
            "
          >
            Premium Experience
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="
              mt-6
              text-5xl
              sm:text-6xl
              md:text-8xl
              lg:text-[10rem]
              font-black
              leading-none
            "
          >
            BOOM
            <span className="block text-orange-500">BURGER</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="
              mx-auto
              mt-6
              max-w-2xl
              text-base
              sm:text-lg
              md:text-xl
              text-white/70
            "
          >
            Taste the future. Crafted with explosive flavor, cinematic
            presentation, and unforgettable experience.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.8 }}
          >
            <a
              href="#explosion"
              className="
    mt-10
    inline-block
    rounded-full
    bg-orange-500
    px-8
    py-4
    font-semibold
    transition-all
    duration-300
    hover:scale-105
    hover:bg-orange-400
  "
            >
              Explore Now
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
        }}
        className="
          absolute
        bottom-4 md:bottom-8
          left-1/2
          -translate-x-1/2
        "
      >
        <div className="flex h-12 w-6 justify-center rounded-full border border-white/40">
          <div className="mt-2 h-2 w-2 rounded-full bg-white" />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
