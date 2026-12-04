import { useEffect, useState } from 'react'
import { ArrowRight, Menu, Moon, Sun, X } from 'lucide-react'

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar({ activeId, theme, onToggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky z-50 px-4 sm:px-6 ${
        scrolled ? 'top-2' : 'top-0 bg-[#F7F7F7] dark:bg-[#111114]'
      }`}
    >
      <div
        className={`mx-auto ${
          scrolled
            ? 'flex w-fit max-w-full items-center justify-center gap-3 rounded-lg bg-white/90 px-3 py-2 backdrop-blur-md dark:bg-[#17171A]/90'
            : 'flex max-w-6xl items-center justify-end rounded-none bg-transparent px-0 py-4 lg:grid lg:grid-cols-3'
        }`}
      >
        {!scrolled && <div className="hidden lg:block" aria-hidden="true" />}

        <nav
          className={`hidden items-center gap-1 lg:flex ${!scrolled ? 'justify-self-center' : ''}`}
          aria-label="Primary navigation"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`rounded-full px-3 py-1.5 text-sm font-medium ${
                  isActive
                    ? 'bg-[#F05A28]/12 text-[#F05A28]'
                    : 'text-[#555555] hover:text-[#111111] dark:text-[#A1A1AA] dark:hover:text-white'
                }`}
              >
                {item.label}
              </a>
            )
          })}
        </nav>

        <div className={`flex items-center gap-2 ${!scrolled ? 'justify-self-end' : ''}`}>
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#111111] hover:text-[#F05A28] dark:bg-[#232328] dark:text-white"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href="#contact"
            className="hidden items-center gap-1.5 rounded-full bg-[#111111] px-4 py-2 text-xs font-bold text-white hover:bg-[#F05A28] sm:inline-flex dark:bg-[#F05A28] dark:hover:bg-[#d94d1f]"
          >
            <span>Get in Touch</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#111111] lg:hidden dark:bg-[#232328] dark:text-white"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="mx-auto mt-2 max-w-sm rounded-lg bg-white/95 px-4 py-3 backdrop-blur-md lg:hidden dark:bg-[#17171A]/95"
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={`block rounded-full px-4 py-2.5 text-center text-sm font-medium ${
                      isActive
                        ? 'bg-[#F05A28]/12 text-[#F05A28]'
                        : 'text-[#555555] hover:bg-black/5 dark:text-[#A1A1AA] dark:hover:bg-white/5'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      )}
    </header>
  )
}
