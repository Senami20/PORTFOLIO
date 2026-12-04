import { ArrowRight } from 'lucide-react'

function ToolLogo({ name }) {
  const cls = 'h-4 w-4 shrink-0'
  switch (name) {
    case 'React':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={cls} aria-hidden="true">
          <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
        </svg>
      )
    case 'JavaScript':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={cls} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3" fillOpacity="0.16" />
          <path d="M10.5 16.8c0 1.4-.8 2.2-2.2 2.2-1 0-1.7-.5-2.1-1.2l1.2-.8c.2.4.5.7 1 .7.5 0 .8-.2.8-1V11h1.3v5.8Zm5.9-.3c0 1.5-1.1 2.5-2.8 2.5-1.4 0-2.4-.7-2.9-1.6l1.2-.7c.3.6.9 1 1.7 1 .8 0 1.3-.3 1.3-.9 0-.6-.4-.8-1.4-1.2l-.5-.2c-1.4-.6-2.2-1.3-2.2-2.7 0-1.4 1.1-2.4 2.6-2.4 1.2 0 2 .5 2.5 1.4l-1.2.7c-.3-.5-.7-.8-1.3-.8-.6 0-1 .3-1 .8 0 .5.4.8 1.3 1.2l.5.2c1.6.6 2.2 1.3 2.2 2.7Z" />
        </svg>
      )
    case 'Tailwind CSS':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={cls} aria-hidden="true">
          <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.5 6 12 6Zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.5 12 7 12Z" />
        </svg>
      )
    case 'HTML & CSS':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={cls} aria-hidden="true">
          <path d="M4 3h16l-1.5 15L12 21l-6.5-3L4 3Z" strokeLinejoin="round" />
          <path d="M8.5 8.5h7M9 12.5h6M9.5 16l2.5 1 2.5-1" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case 'Git':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={cls} aria-hidden="true">
          <circle cx="6" cy="6" r="2.2" />
          <circle cx="18" cy="6" r="2.2" />
          <circle cx="12" cy="18" r="2.2" />
          <path d="M6 8.2V11a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3V8.2M12 14v1.8" />
        </svg>
      )
    case 'Vite':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={cls} aria-hidden="true">
          <path d="M12 21 3 5l9 2.5L21 5l-9 16Z" strokeLinejoin="round" />
          <path d="M12 7.5 9.5 13h3l-1 4.5 4-6.5h-3l1.5-3.5Z" fill="currentColor" stroke="none" />
        </svg>
      )
    default:
      return null
  }
}

export default function Hero({ profile, toolStrip }) {
  return (
    <section
      id="home"
      className="relative bg-[#F7F7F7] dark:bg-[#111114] pt-10 sm:pt-14 pb-12 sm:pb-16 overflow-hidden"
    >
      <div className="mx-auto px-4 sm:px-6 max-w-6xl">
        <div className="items-center gap-12 lg:gap-10 grid grid-cols-1 lg:grid-cols-12">
          {/* Left Column: Pill Eyebrow, Bold Uppercase Headline + Sparkle, Bio, Pill CTA */}
          <div className="lg:col-span-7">
            <span className="inline-flex items-center bg-white dark:bg-[#1C1C21] px-4 py-1.5 rounded-full font-semibold text-[#555555] dark:text-[#D4D4D8] text-xs">
              Welcome to {profile.name}&apos;s Portfolio
            </span>

            <div className="relative mt-5">
              <h1 className="font-black text-[#111111] lg:text-[3.5rem] dark:text-white text-4xl sm:text-5xl uppercase leading-[1.06] tracking-tight">
                HI, I&apos;M KEHINDE
                <br />
                A FRONTEND
                <br />
                <span className="inline-flex items-center gap-3">
                  <span>DEVELOPER</span>
                  {/* Crisp outline starburst matching reference */}
                  <svg
                    className="inline-block w-10 sm:w-12 h-10 sm:h-12 text-[#111111] dark:text-[#F05A28] shrink-0"
                    viewBox="0 0 64 64"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M32 6L36 25L55 19L41 33L58 43L38 41L35 59L28 41L10 47L23 33L8 21L27 25L32 6Z"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </h1>
            </div>

            <p className="mt-5 max-w-lg text-[#555555] dark:text-[#A1A1AA] text-sm sm:text-base leading-relaxed">
              {profile.tagline}
            </p>

            {/* Primary Pill Button with Circular Arrow Badge matching reference */}
            <div className="flex flex-wrap items-center gap-4 mt-8">
              <div className="inline-flex relative items-center">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-4 bg-[#111111] hover:bg-[#F05A28] dark:bg-[#F05A28] dark:hover:bg-[#d94d1f] py-2 pr-2 pl-6 rounded-full font-bold text-white text-sm"
                >
                  <span>Get in Touch</span>
                  <span className="inline-flex justify-center items-center bg-white rounded-full w-8 h-8 text-[#111111]">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </a>
                {/* Subtle 3-dash accent burst below-right of CTA */}
                <svg
                  className="-mb-8 ml-1 w-6 h-6 text-[#111111]/70 dark:text-white/60 pointer-events-none"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 12L10 18M11 8L17 12M6 18L8 22"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <a
                href="#skills"
                className="inline-flex items-center gap-2 bg-white dark:bg-[#1C1C21] px-5 py-3 rounded-full font-bold text-[#111111] hover:text-[#F05A28] dark:text-white text-sm"
              >
                <span>Explore Skills</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Portrait Card with Floating Top-Left Metric Card & Bottom Pill */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto pt-4 pb-6 max-w-sm">
              {/* Main Portrait Backdrop Card (8px radius, zero border) */}
              <div className="relative bg-gradient-to-b from-[#D4D4D8] dark:from-[#26262C] via-[#E4E4E7] dark:via-[#1C1C21] to-[#F4F4F5] dark:to-[#151518] rounded-lg aspect-[4/4.6] overflow-hidden">
                <img
                  src={profile.portraitUrl}
                  alt={profile.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Floating Top-Left Stat Badge (8px radius) */}
              <div className="top-0 -left-3 sm:-left-6 z-10 absolute bg-white dark:bg-[#17171A] px-4 py-3 rounded-lg">
                <p className="font-extrabold text-[#111111] dark:text-white text-xs leading-tight">
                  12+ Built
                  <br />
                  Projects
                </p>
                <div className="flex -space-x-2 mt-2">
                  <img
                    src={profile.portraitUrl}
                    alt=""
                    aria-hidden="true"
                    className="rounded-full ring-2 ring-white dark:ring-[#17171A] w-6 h-6 object-cover object-top"
                  />
                  <span className="inline-flex justify-center items-center bg-[#F05A28] rounded-full ring-2 ring-white dark:ring-[#17171A] w-6 h-6 font-bold text-[10px] text-white">
                    React
                  </span>
                  <span className="inline-flex justify-center items-center bg-[#111111] dark:bg-[#27272E] rounded-full ring-2 ring-white dark:ring-[#17171A] w-6 h-6 font-bold text-[10px] text-white">
                    JS
                  </span>
                </div>
              </div>

              {/* Floating Bottom-Center Role Pill */}
              <div className="bottom-0 z-10 absolute inset-x-4 flex justify-center">
                <span className="inline-flex justify-center items-center bg-[#111111] dark:bg-[#F05A28] px-5 py-2.5 rounded-full max-w-full font-bold text-white text-xs sm:text-sm truncate">
                  {profile.role}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Scrolling Stack / Tool Marquee with Logos */}
        <div className="mt-14 pt-6 overflow-hidden marquee-mask">
          <div className="items-center gap-8 marquee-track">
            {[...toolStrip, ...toolStrip].map((tool, index) => (
              <div
                key={`${tool}-${index}`}
                aria-hidden={index >= toolStrip.length}
                className="flex items-center gap-8 shrink-0"
              >
                <span className="inline-flex items-center gap-2.5 font-extrabold text-[#3F3F46] hover:text-[#F05A28] dark:hover:text-[#F05A28] dark:text-[#A1A1AA] text-xs uppercase tracking-[0.18em]">
                  <ToolLogo name={tool} />
                  <span>{tool}</span>
                </span>
                <span className="font-bold text-[#A1A1AA] text-xs" aria-hidden="true">
                  +
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
