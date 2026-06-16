import { motion } from "framer-motion";
import { Flame, Beef, Leaf, Zap } from "lucide-react";

const features = [
  {
    icon: Flame,
    title: "Flame Grilled",
    description:
      "Perfectly grilled to create a rich smoky flavor in every bite.",
  },
  {
    icon: Beef,
    title: "Premium Protein",
    description:
      "Made with a juicy premium patty packed with bold flavor and satisfaction.",
  },
  {
    icon: Leaf,
    title: "Farm Fresh",
    description:
      "Fresh vegetables carefully selected for crunch, freshness and quality.",
  },
  {
    icon: Zap,
    title: "Future Flavor",
    description:
      "Engineered with premium ingredients for a next-generation burger experience.",
  },
];

const WhyBoomBurger = () => {
  return (
    <section
      id="why-boomburger"
      className="relative overflow-hidden bg-[#050505] py-24 md:py-32"
    >
      {/* Background Glow */}

      <div
        className="
          absolute
          left-1/2
          top-1/2
          h-[700px]
          w-[700px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-orange-500/10
          blur-[180px]
        "
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Header */}

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <span className="text-sm uppercase tracking-[0.4em] text-orange-400">
            Why Choose Us
          </span>

          <h2
            className="
              mt-6
              text-4xl
              font-black
              sm:text-5xl
              md:text-7xl
            "
          >
            WHY BOOMBURGER
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-white/60">
            Every ingredient, every layer and every bite is engineered to
            deliver the ultimate burger experience.
          </p>
        </motion.div>

        {/* Feature Cards */}

        <div
          className="
            mt-20
            grid
            gap-6
            sm:grid-cols-2
            xl:grid-cols-4
          "
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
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
                  hover:bg-white/[0.07]
                "
              >
                <div
                  className="
                    flex
                    h-16
                    w-16
                    items-center
                    justify-center
                    rounded-2xl
                    bg-orange-500/10
                    text-orange-400
                  "
                >
                  <Icon size={32} />
                </div>

                <h3 className="mt-6 text-2xl font-bold">{feature.title}</h3>

                <p className="mt-4 leading-relaxed text-white/60">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyBoomBurger;
