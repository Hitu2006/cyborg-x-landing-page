import { Brain, Shield, Cpu } from "lucide-react"
import { motion } from "framer-motion"

function Features() {
  const features = [
    {
      title: "Neural AI",
      desc: "Advanced machine intelligence.",
      icon: Brain,
    },
    {
      title: "Cyber Security",
      desc: "Future-proof digital protection.",
      icon: Shield,
    },
    {
      title: "Bio Integration",
      desc: "Human and machine synergy.",
      icon: Cpu,
    },
  ]

  return (
    <section id="features" className="py-24 px-8">
      <h2 className="text-4xl font-bold text-center mb-12">
        Core Technologies
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        {features.map((feature, index) => {
          const Icon = feature.icon

          return (
            <motion.div
  key={feature.title}
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{
  duration: 0.6,
  delay: index * 0.2,
}}
  viewport={{ once: true }}
  className="
                bg-white/5
                border border-cyan-500/20
                rounded-2xl
                p-6
                hover:scale-105
                hover:border-cyan-400
                hover:shadow-[0_0_25px_rgba(34,211,238,0.4)]
                transition-all
                duration-300
              "
            >
              <Icon
                size={40}
                className="text-cyan-400 mb-4"
              />

              <h3 className="text-2xl text-cyan-400 mb-3">
                {feature.title}
              </h3>

              <p className="text-gray-400">
                {feature.desc}
              </p>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}

export default Features