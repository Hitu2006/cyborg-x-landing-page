import { motion } from "framer-motion"
function Stats() {
  const stats = [
    {
      number: "10M+",
      label: "Users Connected",
    },
    {
      number: "99.9%",
      label: "AI Accuracy",
    },
    {
      number: "24/7",
      label: "Neural Processing",
    },
  ]

  return (
    <section id="stats" className="py-24 px-8">
      <div className="grid md:grid-cols-3 gap-8 text-center">
        {stats.map((stat) => (
          <motion.div
  key={stat.label}
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
  viewport={{ once: true }}
            className="
bg-white/5
p-8
rounded-2xl
border
border-cyan-500/20
hover:border-cyan-400
hover:scale-105
hover:shadow-[0_0_25px_rgba(34,211,238,0.4)]
transition-all
duration-300
"
          >
            <h2 className="text-5xl font-bold text-cyan-400">
              {stat.number}
            </h2>

            <p className="text-gray-400 mt-3">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default Stats