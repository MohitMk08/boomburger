import { motion } from "framer-motion";

import bun from "../../assets/images/bun.png";
import lettuce from "../../assets/images/lettuce.png";
import tomato from "../../assets/images/tomato.png";
import cheese from "../../assets/images/cheese.png";
import patty from "../../assets/images/patty.png";

const layers = [
  {
    title: "TOP BUN",
    image: bun,
    description:
      "Golden baked perfection designed to deliver softness and structure.",
  },
  {
    title: "HYDRO LETTUCE",
    image: lettuce,
    description: "Fresh, crisp and selected for maximum crunch in every bite.",
  },
  {
    title: "SOLAR TOMATO",
    image: tomato,
    description: "Bright and juicy with naturally balanced sweetness.",
  },
  {
    title: "PLASMA CHEESE",
    image: cheese,
    description: "Creamy richness engineered for ultimate meltability.",
  },
  {
    title: "QUANTUM PATTY",
    image: patty,
    description: "Bold, juicy and packed with explosive flavor.",
  },
];

const Xray = () => {
  return (
    <section
      id="xray"
      className="relative overflow-hidden bg-[#020202] py-24 md:py-32"
    >
      {/* Glow */}
      <div className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500/10 blur-[180px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Header */}

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <span className="text-sm uppercase tracking-[0.4em] text-orange-400">
            Internal Architecture
          </span>

          <h2 className="mt-6 text-4xl font-black sm:text-5xl md:text-7xl">
            X-RAY
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-white/60">
            Every layer serves a purpose. Every ingredient contributes to the
            BOOMBURGER experience.
          </p>
        </motion.div>

        {/* Layers */}

        <div className="mt-24 space-y-24">
          {layers.map((layer, index) => (
            <motion.div
              key={layer.title}
              initial={{
                opacity: 0,
                y: 100,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                duration: 0.8,
                delay: index * 0.1,
              }}
              className="
                border-t
                border-white/10
                pt-12
              "
            >
              <div
                className="
                  grid
                  items-center
                  gap-10
                  lg:grid-cols-2
                "
              >
                {/* Image */}

                <div className="flex justify-center">
                  <motion.img
                    whileHover={{
                      scale: 1.05,
                    }}
                    src={layer.image}
                    alt={layer.title}
                    className="
                      w-[220px]
                      sm:w-[280px]
                      md:w-[350px]
                      object-contain
                      drop-shadow-[0_0_40px_rgba(249,115,22,0.4)]
                    "
                  />
                </div>

                {/* Content */}

                <div>
                  <h3
                    className="
                      text-3xl
                      md:text-5xl
                      font-black
                    "
                  >
                    {layer.title}
                  </h3>

                  <p
                    className="
                      mt-6
                      max-w-xl
                      text-white/60
                      leading-relaxed
                    "
                  >
                    {layer.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Xray;
