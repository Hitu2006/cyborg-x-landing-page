import { motion } from "framer-motion"

function CTA() {
  return (
    <section id="cta" className="py-24 px-8">
      {/* Background Glow */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.5, 0.2],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
        }}
        className="absolute w-[500px] h-[500px] bg-cyan-500 blur-[150px] rounded-full left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
      />

      <div className="relative z-10">

        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold"
        >
          Ready To Join The
          <span className="block text-cyan-400">
            Cyborg Future?
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
          className="text-gray-400 mt-6 text-lg max-w-2xl mx-auto"
        >
          Upgrade your reality with next-generation AI,
          cybernetic intelligence, and futuristic innovation.
        </motion.p>

        <motion.button
          whileHover={{
            scale: 1.1,
          }}
          whileTap={{
            scale: 0.95,
          }}
          className="
            mt-10
            px-10
            py-5
            bg-cyan-500
            text-black
            rounded-full
            font-bold
            shadow-[0_0_30px_rgba(34,211,238,0.5)]
          "
        >
          Enter The Future
        </motion.button>

      </div>
    </section>
  )
}

export default CTA