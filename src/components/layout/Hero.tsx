
import { FaArrowRight, FaGithub } from 'react-icons/fa'

const Hero = () => {
  return (
    <div  className="relative overflow-hidden bg-transparent">

         {/* Background Blur */}
      <div className="absolute -top-24 -left-20 h-72 w-72 rounded-full bg-blue-900/40 blur-3xl opacity-60 pointer-events-none" />
      <div className="absolute top-40 right-0 h-80 w-80 rounded-full bg-purple-900/40 blur-3xl opacity-50 pointer-events-none" />

      <div className="relative mx-auto flex min-h-[85vh] max-w-7xl flex-col items-center justify-center px-6 text-center">
        <span className="mb-6 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1 text-sm font-medium text-blue-300">
          Star Wars Character Explorer
        </span>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold letter-spacing-tight text-white drop-shadow-md">
          Explore the <br />
          Star Wars Universe
        </h1>

        <p className="text-lg text-slate-300">
          Discover iconic characters, their homeworlds,species, films, and more through a modern <br /> interactive experience. </p>
    

      <div className="mt-10 flex flex-wrap items-center justify-center gap-4">

        <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
          Browse Characters 
          <FaArrowRight />
        </button>


        <a
            href="https://github.com/palkikhare21/Star-Wars-character-app"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/50 px-6 py-3 font-medium text-slate-200 transition hover:bg-slate-700"
          >
            <FaGithub />
            View Source
          </a>
      </div>
 <p className="mt-16 text-sm text-slate-400">
          Scroll to explore ↓
        </p>
      </div>
    </div>
  )
}

export default Hero
