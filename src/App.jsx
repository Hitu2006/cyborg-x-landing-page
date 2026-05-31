import cyborg from "./assets/hero.png"
import Footer from "./components/Footer"
import CTA from "./components/CTA"
import Stats from "./components/Stats"
import Features from "./components/Features"
import { motion } from "framer-motion"
function App() {
  return (
    <div className="min-h-screen bg-[#050816] text-white overflow-hidden relative">

      {/* Background Glow */}
      <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-cyan-500 blur-[150px] opacity-20 rounded-full"></div>

      <div className="absolute bottom-[-100px] right-[-100px] w-[300px] h-[300px] bg-purple-500 blur-[150px] opacity-20 rounded-full"></div>

      {/* Navbar */}
      <motion.nav
  initial={{ opacity: 0, y: -50 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  className="flex justify-between items-center px-8 py-6 border-b border-cyan-500/20"
>
       <motion.h1
  animate={{
    textShadow: [
      "0 0 10px #22d3ee",
      "0 0 25px #22d3ee",
      "0 0 10px #22d3ee",
    ],
  }}
  transition={{
    duration: 2,
    repeat: Infinity,
  }}
  className="text-3xl font-bold text-cyan-400 tracking-widest"
>
  CYBORG-X
</motion.h1>

<div className="flex gap-8 text-gray-300 font-medium">
  <a
    href="#home"
    className="hover:text-cyan-400 transition duration-300 hover:drop-shadow-[0_0_10px_#22d3ee]"
  >
    Home
  </a>

  <a
    href="#features"
    className="hover:text-cyan-400 transition duration-300 hover:drop-shadow-[0_0_10px_#22d3ee]"
  >
    Features
  </a>

  <a
    href="#stats"
    className="hover:text-cyan-400 transition duration-300 hover:drop-shadow-[0_0_10px_#22d3ee]"
  >
    Stats
  </a>

  <a
    href="#cta"
    className="hover:text-cyan-400 transition duration-300 hover:drop-shadow-[0_0_10px_#22d3ee]"
  >
    CTA
  </a>
</div>

<button className="border border-cyan-400 px-5 py-2 rounded-full hover:bg-cyan-400 hover:text-black transition duration-300">
  Enter Future
</button>
      </motion.nav>

      {/* Hero Section */}
      {/* Hero Section */}
<section
  id="home"
  className="flex flex-col md:flex-row justify-center items-center h-[85vh] px-10 relative z-10 gap-12"
>
<div className="flex-1 text-center md:text-left">
        <p className="uppercase tracking-[8px] text-cyan-400 text-sm mb-4">
          Evolution Begins
        </p>

<motion.h1
  initial={{ opacity: 0, y: -80 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 1 }}
  className="text-5xl md:text-7xl font-extrabold leading-tight max-w-5xl"
>
          Welcome to the
          <span
  className="
  block
  bg-gradient-to-r
  from-cyan-400
  via-blue-500
  to-cyan-300
  bg-clip-text
  text-transparent
  drop-shadow-[0_0_30px_#22d3ee]
"
>
  Cyborg Future
</span>
        </motion.h1>

        <p className="text-gray-400 mt-6 max-w-2xl text-lg">
          Experience futuristic AI-powered technology,
          cybernetic intelligence, neon aesthetics,
          and digital evolution.
        </p>

        <motion.div
  initial={{ opacity: 0, y: 50 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 1, delay: 0.5 }}
  className="flex gap-4 mt-10"
>

         <button
  className="
  bg-gradient-to-r
  from-cyan-400
  to-blue-500
  text-black
  px-8
  py-4
  rounded-full
  font-bold
  hover:scale-110
  transition
  duration-300
  shadow-[0_0_40px_rgba(34,211,238,0.6)]
  "
>
  Explore Now
</button>

          <button className="border border-cyan-400 px-8 py-4 rounded-full hover:bg-cyan-400 hover:text-black transition duration-300">
            Learn More
          </button>

        </motion.div>
        </div>
        <motion.div
  animate={{
  y: [0, -15, 0],
  rotate: [0, 1.5, -1.5, 0],
}}
  transition={{
    duration: 4,
    repeat: Infinity,
    ease: "easeInOut",
  }}
  className="flex-1 flex justify-center items-center relative"
>

  {/* Glow behind robot */}
  <motion.div
  animate={{
    scale: [1, 1.2, 1],
    opacity: [0.2, 0.5, 0.2],
  }}
  transition={{
    duration: 3,
    repeat: Infinity,
  }}
  className="absolute w-[500px] h-[500px] bg-cyan-500 blur-[150px] rounded-full"
/>
 <img
  src={cyborg}
  alt="CYBORG-X"
  className="w-[450px] md:w-[650px] relative z-10"
/>

</motion.div>
      </section>

<Features />
<Stats />
<CTA />
<Footer />
</div>
  )
}

export default App;