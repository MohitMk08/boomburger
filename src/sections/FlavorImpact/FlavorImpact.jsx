import { motion } from "framer-motion";
import CountUp from "react-countup";

const stats = [
  {
    value: 100,
    suffix: "%",
    label: "Fresh Ingredients",
  },
  {
    value: 25,
    suffix: "g",
    label: "Protein Power",
  },
  {
    value: 500,
    suffix: "+",
    label: "Flavor Calories",
  },
  {
    value: 10,
    suffix: "/10",
    label: "Taste Score",
  },
];

const FlavorImpact = () => {
  return (
    <section
      id="flavor-impact"
      className="relative overflow-hidden bg-black py-24 md:py-32"
    >
      {/* Glow */}

      <div className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500/10 blur-[180px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <span className="text-sm uppercase tracking-[0.4em] text-orange-400">
            Flavor Analytics
          </span>

          <h2 className="mt-6 text-4xl font-black sm:text-5xl md:text-7xl">
            FLAVOR IMPACT
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-white/60">
            Precision-engineered flavor metrics that define the BOOMBURGER
            experience.
          </p>
        </motion.div>

        {/* Stats */}

        <div className="mt-20 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{
                opacity: 0,
                y: 80,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.15,
                duration: 0.8,
              }}
              whileHover={{
                y: -10,
              }}
              className="
                rounded-3xl
                border
                border-white/10
                bg-white/5
                p-8
                backdrop-blur-xl
                transition-all
                duration-500
                hover:border-orange-500/40
              "
            >
              <h3
                className="
                  text-5xl
                  sm:text-6xl
                  lg:text-7xl
                  font-black
                  text-orange-400
                "
              >
                {stat.value}
                {stat.suffix}
              </h3>

              <p className="mt-4 text-lg text-white/70">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FlavorImpact;
