
import { FaArrowRight, FaGithub } from 'react-icons/fa'

const Hero = () => {
  return (
    <div  className="relative overflow-hidden bg-white">

         {/* Background Blur */}
      <div className="absolute -top-24 -left-20 h-72 w-72 rounded-full bg-blue-100 blur-3xl opacity-60" />
      <div className="absolute top-40 right-0 h-80 w-80 rounded-full bg-indigo-100 blur-3xl opacity-50" />

      <div className="relative mx-auto flex min-h-[85vh] max-w-7xl flex-col items-center justify-center px-6 text-center">
        <span className="mb-6 rounded-full border border-blue-200 bg-blue-50 px-4 py-1 text-sm font-medium text-blue-700">
          Star Wars Character Explorer
        </span>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold letter-spacing-tight text-gray-800">
          Explore the <br />
          Star Wars Universe
        </h1>

        <p className="text-lg text-gray-600">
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
            className="flex items-center gap-2 rounded-xl border border-gray-300 px-6 py-3 font-medium text-gray-700 transition hover:bg-gray-100"
          >
            <FaGithub />
            View Source
          </a>
      </div>
 <p className="mt-16 text-sm text-gray-400">
          Scroll to explore ↓
        </p>
      </div>
    </div>
  )
}

export default Hero
