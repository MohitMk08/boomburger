import { motion } from "framer-motion";

import lettuce from "../../assets/images/lettuce.png";
import tomato from "../../assets/images/tomato.png";
import cheese from "../../assets/images/cheese.png";
import patty from "../../assets/images/patty.png";
import bun from "../../assets/images/bun.png";

const ingredients = [
  {
    title: "HYDRO LETTUCE",
    image: lettuce,
    description:
      "Fresh, crisp and selected to deliver maximum crunch in every bite.",
  },
  {
    title: "SOLAR TOMATO",
    image: tomato,
    description: "Naturally sweet and vibrant, adding brightness and balance.",
  },
  {
    title: "PLASMA CHEESE",
    image: cheese,
    description:
      "Creamy, rich and perfectly melted for the ultimate flavor experience.",
  },
  {
    title: "QUANTUM PATTY",
    image: patty,
    description: "Juicy, flavorful and engineered for explosive satisfaction.",
  },
  {
    title: "SIGNATURE BUN",
    image: bun,
    description:
      "Soft, golden and lightly toasted to hold perfection together.",
  },
];

const IngredientLab = () => {
  return (
    <section id="ingredient-lab" className="relative bg-[#050505]">
      {ingredients.map((item, index) => (
        <div
          key={item.title}
          className="
            relative
            min-h-screen
            flex
            items-center
            overflow-hidden
          "
        >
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
              bg-orange-500/10
              blur-[140px]
            "
          />

          <div
            className="
              relative
              z-10
              mx-auto
              grid
              max-w-7xl
              items-center
              gap-12
              px-6
              py-20
              lg:grid-cols-2
            "
          >
            {/* Text */}

            <motion.div
              initial={{
                opacity: 0,
                x: -100,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="uppercase tracking-[0.4em] text-orange-400 text-sm">
                Ingredient {index + 1}
              </span>

              <h2
                className="
                  mt-6
                  text-4xl
                  sm:text-5xl
                  md:text-7xl
                  font-black
                  leading-none
                "
              >
                {item.title}
              </h2>

              <p
                className="
                  mt-8
                  max-w-lg
                  text-base
                  md:text-lg
                  leading-relaxed
                  text-white/60
                "
              >
                {item.description}
              </p>
            </motion.div>

            {/* Image */}

            <motion.div
              initial={{
                opacity: 0,
                x: 100,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="flex justify-center"
            >
              <motion.img
                animate={{
                  y: [0, -15, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 4,
                  ease: "easeInOut",
                }}
                src={item.image}
                alt={item.title}
                className="
                  w-[260px]
                  sm:w-[320px]
                  md:w-[420px]
                  lg:w-[500px]
                  object-contain
                  drop-shadow-[0_0_40px_rgba(249,115,22,0.4)]
                "
              />
            </motion.div>
          </div>
        </div>
      ))}
    </section>
  );
};

export default IngredientLab;
