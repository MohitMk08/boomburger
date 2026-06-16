import { motion } from "framer-motion";

import bun from "../../assets/images/bun.png";
import lettuce from "../../assets/images/lettuce.png";
import tomato from "../../assets/images/tomato.png";
import cheese from "../../assets/images/cheese.png";
import patty from "../../assets/images/patty.png";

const ingredients = [
  {
    image: lettuce,
    title: "Hydro Lettuce",
    description: "Fresh, crisp and selected for maximum crunch.",
  },
  {
    image: tomato,
    title: "Solar Tomato",
    description: "Bright flavor with naturally balanced sweetness.",
  },
  {
    image: cheese,
    title: "Plasma Cheese",
    description: "Melted perfection engineered for richness.",
  },
  {
    image: patty,
    title: "Quantum Patty",
    description: "Juicy, flavorful and packed with bold character.",
  },
  {
    image: bun,
    title: "Signature Bun",
    description: "Soft, golden and perfectly toasted.",
  },
];

const Explosion = () => {
  return (
    <section
      id="explosion"
      className="relative overflow-hidden bg-black py-24 md:py-32"
    >
      {/* Background Glow */}
      <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500/10 blur-[140px]" />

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
            Ingredient Breakdown
          </span>

          <h2 className="mt-6 text-4xl font-black sm:text-5xl md:text-7xl">
            EXPLOSION
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-white/60">
            Every ingredient is carefully selected to create the ultimate flavor
            experience.
          </p>
        </motion.div>

        {/* Cards */}

        <div className="mt-20 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {ingredients.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.8,
                delay: index * 0.1,
              }}
              whileHover={{
                y: -10,
              }}
              className="
                group
                rounded-3xl
                border
                border-white/10
                bg-white/5
                p-6
                backdrop-blur-xl
                transition-all
                duration-500
                hover:border-orange-500/40
                hover:bg-white/10
              "
            >
              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src={item.image}
                  alt={item.title}
                  className="
                    h-60
                    w-full
                    object-contain
                    transition-transform
                    duration-700
                    group-hover:scale-110
                  "
                />
              </div>

              <h3 className="mt-6 text-xl font-bold">{item.title}</h3>

              <p className="mt-3 text-sm leading-relaxed text-white/60">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Explosion;
