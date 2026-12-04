import { Briefcase } from 'lucide-react'
import { useRevealOnScroll } from '../hooks/useRevealOnScroll'

export default function Timeline({ timeline }) {
  const { ref, isVisible } = useRevealOnScroll()

  return (
    <section
      id="experience"
      ref={ref}
      className={`reveal-section ${isVisible ? 'is-visible' : ''} bg-white py-20 sm:py-24 dark:bg-[#0D0D0F]`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F05A28]">
            Background
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#111111] sm:text-4xl dark:text-white">
            Experience Timeline
          </h2>
        </div>

        <div className="relative space-y-6 pl-6 sm:pl-8">
          {timeline.map((item, idx) => (
            <div
              key={`${item.year}-${idx}`}
              className="relative rounded-lg bg-[#F7F7F7] p-6 dark:bg-[#17171A]"
            >
              <span
                className="absolute top-6 -left-[33px] inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#F05A28] ring-4 ring-white sm:-left-[41px] dark:ring-[#0D0D0F]"
                aria-hidden="true"
              />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#F05A28]/12 px-3 py-1 text-xs font-bold text-[#F05A28]">
                  <Briefcase className="h-3.5 w-3.5" />
                  {item.year}
                </span>
                <span className="text-sm font-semibold text-[#555555] dark:text-[#A1A1AA]">
                  {item.company}
                </span>
              </div>
              <h3 className="mt-3 text-lg font-bold text-[#111111] dark:text-white">{item.role}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#555555] dark:text-[#A1A1AA]">
                {item.summary}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
