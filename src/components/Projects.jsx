import { useState } from 'react'
import { ArrowRight, ExternalLink } from 'lucide-react'
import { useRevealOnScroll } from '../hooks/useRevealOnScroll'

function GitHubIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2.16c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.8 1.19 1.83 1.19 3.08 0 4.41-2.7 5.39-5.27 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  )
}

const CATEGORIES = ['All', 'React', 'JavaScript', 'HTML/CSS']

export default function Projects({ projects }) {
  const [activeCategory, setActiveCategory] = useState('All')
  const { ref, isVisible } = useRevealOnScroll()

  const filtered =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === activeCategory)

  return (
    <section
      id="projects"
      ref={ref}
      className={`reveal-section ${isVisible ? 'is-visible' : ''} bg-white py-20 sm:py-24 dark:bg-[#0D0D0F]`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F05A28]">
            Selected Work
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#111111] sm:text-4xl dark:text-white">
            Selected Projects That Deliver Impact
          </h2>

          {/* Filter Buttons */}
          <div
            className="mt-6 flex flex-wrap justify-center gap-2"
            role="group"
            aria-label="Filter projects by stack"
          >
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-4 py-1.5 text-xs font-bold transition sm:text-sm ${
                    isSelected
                      ? 'bg-[#F05A28] text-white'
                      : 'bg-[#F7F7F7] text-[#555555] hover:text-[#111111] dark:bg-[#17171A] dark:text-[#A1A1AA] dark:hover:text-white'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="mt-10 rounded-lg bg-[#F7F7F7] p-10 text-center dark:bg-[#17171A]">
            <p className="text-sm font-medium text-[#555555] dark:text-[#A1A1AA]">
              No projects found in this category yet.
            </p>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-lg bg-[#F7F7F7] transition hover:-translate-y-1 dark:bg-[#17171A]"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#17171A]">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#F05A28]">
                    {project.category}
                  </span>
                  <h3 className="mt-2 text-lg font-bold text-[#111111] dark:text-white">
                    {project.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#555555] dark:text-[#A1A1AA]">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg bg-white px-2.5 py-1 text-xs font-medium text-[#555555] dark:bg-[#232328] dark:text-[#D4D4D8]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center gap-4 pt-4 text-sm font-semibold">
                    <span
                      aria-disabled="true"
                      className="inline-flex cursor-default select-none items-center gap-1.5 rounded-full text-[#F05A28]"
                    >
                      <ExternalLink className="h-4 w-4" />
                      <span>Live Demo</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                    <span
                      aria-disabled="true"
                      className="inline-flex cursor-default select-none items-center gap-1.5 rounded-full text-[#555555] dark:text-[#A1A1AA]"
                    >
                      <GitHubIcon className="h-4 w-4" />
                      <span>GitHub</span>
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
