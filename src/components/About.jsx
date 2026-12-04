import { ArrowRight, Download } from 'lucide-react'
import { useRevealOnScroll } from '../hooks/useRevealOnScroll'

export default function About({ about, profile, stats }) {
  const { ref, isVisible } = useRevealOnScroll()

  return (
    <section
      id="about"
      ref={ref}
      className={`reveal-section ${isVisible ? 'is-visible' : ''} bg-white py-20 sm:py-24 dark:bg-[#0D0D0F]`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Numbers That Reflect Real Impact */}
        <div>
          <h2 className="max-w-sm text-3xl font-extrabold tracking-tight text-[#111111] sm:text-4xl dark:text-white">
            Numbers That Reflect Real Impact
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-lg bg-[#F7F7F7] p-6 dark:bg-[#17171A]"
              >
                <p className="text-4xl font-black tracking-tight text-[#111111] dark:text-white">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm text-[#555555] dark:text-[#A1A1AA]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Designing Experiences That Make an Impact */}
        <div className="mt-20 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left: Clean Portrait Frame */}
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-sm overflow-hidden rounded-lg bg-[#F7F7F7] dark:bg-[#17171A]">
              <img
                src={profile.portraitUrl}
                alt={profile.name}
                className="aspect-[4/4.5] w-full object-cover object-top"
              />
            </div>
          </div>

          {/* Right: Story + Details + Download CV CTA */}
          <div className="min-w-0 lg:col-span-7">
            <h2 className="text-3xl font-extrabold tracking-tight text-[#111111] sm:text-4xl dark:text-white">
              {about.headline}
            </h2>

            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#555555] sm:text-base dark:text-[#A1A1AA]">
              {about.bio.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {about.details.map((item) => (
                <div
                  key={item.label}
                  className="min-w-0 rounded-lg bg-[#F7F7F7] px-4 py-3 text-sm dark:bg-[#17171A]"
                >
                  <span className="block text-xs font-bold uppercase tracking-wider text-[#F05A28]">
                    {item.label}
                  </span>
                  <span className="mt-0.5 block truncate font-semibold text-[#111111] dark:text-white">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={profile.cvUrl}
                download="Kehinde-Kuton-CV.html"
                className="inline-flex items-center gap-2 rounded-full bg-[#F05A28] px-6 py-3 text-sm font-bold text-white hover:bg-[#d94d1f]"
              >
                <Download className="h-4 w-4" />
                <span>Download CV</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-6 py-3 text-sm font-bold text-white hover:bg-[#333333] dark:bg-[#232328]"
              >
                <span>Get in Touch</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
