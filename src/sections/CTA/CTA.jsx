import { motion } from "framer-motion";

const CTA = () => {
  return (
    <section id="cta" className="relative overflow-hidden bg-[#050505] py-24">
      <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500/10 blur-[180px]" />

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        <motion.h2
          initial={{
            opacity: 0,
            y: 80,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          className="
            text-4xl
            sm:text-5xl
            md:text-7xl
            font-black
          "
        >
          READY TO TASTE
          <span className="block text-orange-500">THE FUTURE?</span>
        </motion.h2>

        <p className="mx-auto mt-8 max-w-2xl text-white/60">
          Experience the next generation of burgers, engineered for maximum
          satisfaction.
        </p>

        <button
          className="
            mt-10
            rounded-full
            bg-orange-500
            px-10
            py-4
            text-lg
            font-semibold
            transition-all
            duration-300
            hover:scale-105
            hover:bg-orange-400
          "
        >
          Order BOOMBURGER
        </button>
      </div>
    </section>
  );
};

export default CTA;
