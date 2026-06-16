import { motion } from "framer-motion";

const reviews = [
  {
    name: "Alex Carter",
    role: "Food Enthusiast",
    review:
      "The most futuristic burger experience I've ever seen. Every layer feels premium.",
  },
  {
    name: "Sarah Wilson",
    role: "Burger Lover",
    review:
      "The perfect balance of flavor, texture and presentation. Absolutely unforgettable.",
  },
  {
    name: "Michael Stone",
    role: "Food Blogger",
    review: "A masterpiece. It feels like Apple designed a burger.",
  },
];

const Reviews = () => {
  return (
    <section
      id="reviews"
      className="relative overflow-hidden bg-[#050505] py-24 md:py-32"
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
            Customer Feedback
          </span>

          <h2 className="mt-6 text-4xl font-black sm:text-5xl md:text-7xl">
            REVIEWS
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-white/60">
            Trusted by burger lovers around the world.
          </p>
        </motion.div>

        {/* Cards */}

        <div className="mt-20 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {reviews.map((review, index) => (
            <motion.div
              key={review.name}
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
                delay: index * 0.2,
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
              <div className="mb-6 text-2xl text-orange-400">★★★★★</div>

              <p className="leading-relaxed text-white/70">"{review.review}"</p>

              <div className="mt-8">
                <h4 className="font-bold">{review.name}</h4>

                <p className="text-sm text-white/50">{review.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
