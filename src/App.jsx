import { useState } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, Sparkles, Code2, Terminal } from 'lucide-react'

function GithubIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z" />
    </svg>
  )
}

const projects = [
  {
    title: 'AURA AI Assistant',
    description: 'AURA is my first open-source hardware project. It is a cool beginner project.',
    tags: ['Arduino','Hardware', 'C++', 'Python', 'AI'],
    github: 'https://github.com/krish-rathineswaran/AURA-AI-Assistant',
    demo: 'https://example.com',
  },
  {
    title: 'Sagacity',
    description: 'Sagacity is a stunning research workspace that makes reason 1000x easier for anyone to do. I made this app using AI agents.',
    tags: ['TypeScript', 'Javascript', 'CSS', 'PLpgSQL', 'TSX','Dockerfile','Research', 'AI', 'Web App'],
    github: 'https://github.com/krish-rathineswaran/sagacity',
    demo: 'https://sagacity.up.railway.app/',
  },
  {
    title: 'resr',
    description: 'resr is a pitch and resume roaster I made using AI agents. It has a stunning design and is one of my first public web app projects. ',
    tags: ['HTML','Javascript','Writing Feedback'],
    github: 'https://github.com/krish-rathineswaran/resr',
    demo: 'https://resr.embarko.app/ | P.S. -> If you are opening this demo, it may take a while to load.',
  },
]

export default function App() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e) => {
    setMousePos({ x: e.clientX, y: e.clientY })
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      className="relative min-h-screen overflow-hidden bg-zinc-950 text-zinc-100 selection:bg-indigo-500/30"
    >
      {/* Interactive Cursor Spotlight */}
      <div
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(99, 102, 241, 0.15), transparent 80%)`,
        }}
      />

      <main className="relative z-10 mx-auto max-w-5xl px-6 py-24">
        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-24"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-sm text-indigo-300">
            <Sparkles className="h-4 w-4" />
            <span>Available for new opportunities</span>
          </div>

          <h1 className="bg-gradient-to-r from-white via-zinc-200 to-zinc-500 bg-clip-text text-5xl font-extrabold tracking-tight text-transparent sm:text-7xl">
            Hi, I&apos;m Your Name.
          </h1>

          <p className="mt-6 max-w-2xl text-lg text-zinc-400">
            Software engineer crafting interactive web experiences, high-performance tools, and clean open-source projects.
          </p>

          <div className="mt-8 flex gap-4">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 font-medium text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-500"
            >
              <GithubIcon className="h-5 w-5" />
              GitHub Profile
            </motion.a>
          </div>
        </motion.section>

        {/* Projects Grid */}
        <section>
          <div className="mb-8 flex items-center gap-2 text-xl font-semibold">
            <Terminal className="h-5 w-5 text-indigo-400" />
            <h2>Featured Projects</h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 0.2 }}
                whileHover={{ y: -6 }}
                className="group relative rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 backdrop-blur-md transition-colors hover:border-indigo-500/50"
              >
                <div className="mb-4 flex items-center justify-between">
                  <Code2 className="h-8 w-8 text-indigo-400" />
                  <div className="flex gap-3 text-zinc-400">
                    <a href={project.github} target="_blank" rel="noreferrer" className="hover:text-white">
                      <GithubIcon className="h-5 w-5" />
                    </a>
                    <a href={project.demo} target="_blank" rel="noreferrer" className="hover:text-white">
                      <ExternalLink className="h-5 w-5" />
                    </a>
                  </div>
                </div>

                <h3 className="text-lg font-bold text-white group-hover:text-indigo-300">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm text-zinc-400">{project.description}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-zinc-800 px-2.5 py-1 text-xs font-medium text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
