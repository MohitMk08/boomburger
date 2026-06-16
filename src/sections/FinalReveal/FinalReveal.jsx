import { motion } from "framer-motion";
import burger from "../../assets/images/burger.png";

const FinalReveal = () => {
  return (
    <section
      id="final-reveal"
      className="relative overflow-hidden bg-black py-24 md:py-32"
    >
      {/* Glow */}

      <div className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500/20 blur-[200px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 text-center">
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-sm uppercase tracking-[0.4em] text-orange-400"
        >
          Final Reveal
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-6 text-5xl font-black sm:text-6xl md:text-8xl"
        >
          BOOMBURGER
        </motion.h2>

        <p className="mx-auto mt-6 max-w-2xl text-white/60">
          Crafted for the future. Designed for flavor.
        </p>

        <motion.img
          initial={{
            opacity: 0,
            scale: 0.8,
          }}
          whileInView={{
            opacity: 1,
            scale: 1,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 1,
          }}
          src={burger}
          alt="BoomBurger"
          className="
            mx-auto
            mt-16
            w-[280px]
            sm:w-[400px]
            md:w-[550px]
            lg:w-[700px]
            object-contain
            drop-shadow-[0_0_80px_rgba(249,115,22,0.5)]
          "
        />
      </div>
    </section>
  );
};

export default FinalReveal;
