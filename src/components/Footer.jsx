const CURRENT_YEAR = new Date().getFullYear()

export default function Footer({ profile, socials }) {
  return (
    <footer className="bg-white py-8 dark:bg-[#0D0D0F]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-[#555555] sm:flex-row sm:px-6 dark:text-[#A1A1AA]">
        <p>
          &copy; {CURRENT_YEAR} {profile.name}. Built with React &amp; Tailwind CSS.
        </p>

        <div className="flex items-center gap-5">
          {socials.map((item) => {
            const label = item.name || item.label
            return (
              <span
                key={label}
                aria-disabled="true"
                className="cursor-default select-none font-semibold"
              >
                {label}
              </span>
            )
          })}
        </div>
      </div>
    </footer>
  )
}
