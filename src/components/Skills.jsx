import { Code2, Users, Wrench } from 'lucide-react'
import { useRevealOnScroll } from '../hooks/useRevealOnScroll'

const ICON_MAP = {
  Code2,
  Wrench,
  Users,
}

export default function Skills({ skills }) {
  const { ref, isVisible } = useRevealOnScroll()

  return (
    <section
      id="skills"
      ref={ref}
      className={`reveal-section ${isVisible ? 'is-visible' : ''} bg-[#F7F7F7] py-20 sm:py-24 dark:bg-[#0D0D0F]`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F05A28]">
            Capabilities
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#111111] sm:text-4xl dark:text-white">
            Skills &amp; Core Workflow
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#555555] sm:text-base dark:text-[#A1A1AA]">
            Frontend engineering, developer tooling, and collaborative soft skills connected into one
            reliable workflow.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {skills.map((group, index) => {
            const Icon = ICON_MAP[group.iconName] || Code2
            return (
              <div
                key={group.category}
                className="flex flex-col rounded-lg bg-white p-6 sm:p-7 dark:bg-[#17171A]"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#F05A28]/12 text-[#F05A28]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-black tracking-widest text-[#F05A28]">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-extrabold text-[#111111] dark:text-white">
                  {group.category}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#555555] dark:text-[#A1A1AA]">
                  {group.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2 pt-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill.name}
                      className="rounded-lg bg-[#F7F7F7] px-3 py-1.5 text-xs font-semibold text-[#111111] dark:bg-[#232328] dark:text-[#E4E4E7]"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
