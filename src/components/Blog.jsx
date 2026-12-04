import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import { useRevealOnScroll } from '../hooks/useRevealOnScroll'

export default function Blog({ articles }) {
  const [selectedArticle, setSelectedArticle] = useState(null)
  const { ref, isVisible } = useRevealOnScroll()
  const closeButtonRef = useRef(null)
  const triggerButtonRef = useRef(null)
  const wasOpenRef = useRef(false)

  useEffect(() => {
    if (!selectedArticle) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false
        triggerButtonRef.current?.focus()
      }
      return
    }

    wasOpenRef.current = true
    closeButtonRef.current?.focus()

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedArticle(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedArticle])

  return (
    <section
      id="blog"
      ref={ref}
      className={`reveal-section ${isVisible ? 'is-visible' : ''} bg-white py-20 sm:py-24 dark:bg-[#0D0D0F]`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F05A28]">
            Writing & Notes
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#111111] sm:text-4xl dark:text-white">
            Latest Articles
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {articles.map((article) => (
            <article
              key={article.id}
              className="flex flex-col rounded-lg bg-[#F7F7F7] p-6 transition hover:-translate-y-1 dark:bg-[#17171A]"
            >
              <div className="flex items-center justify-between text-xs text-[#555555] dark:text-[#A1A1AA]">
                <span className="font-bold uppercase tracking-wider text-[#F05A28]">
                  {article.tag}
                </span>
                <span>{article.readTime}</span>
              </div>

              <h3 className="mt-3 text-lg font-bold text-[#111111] dark:text-white">
                {article.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-[#555555] dark:text-[#A1A1AA]">
                {article.excerpt}
              </p>

              <div className="mt-5 flex items-center justify-between pt-4 text-xs">
                <span className="text-[#555555] dark:text-[#A1A1AA]">{article.date}</span>
                <button
                  type="button"
                  onClick={(e) => {
                    triggerButtonRef.current = e.currentTarget
                    setSelectedArticle(article)
                  }}
                  className="inline-flex items-center gap-1 rounded-full font-bold text-[#F05A28] transition hover:text-[#d94d1f]"
                >
                  <span>Read more</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      {selectedArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
        >
          <div className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-lg bg-white p-6 sm:p-8 dark:bg-[#17171A]">
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setSelectedArticle(null)}
              aria-label="Close article"
              className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F7F7F7] text-[#111111] transition hover:text-[#F05A28] dark:bg-[#232328] dark:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="text-xs font-bold uppercase tracking-widest text-[#F05A28]">
              {selectedArticle.tag} · {selectedArticle.readTime}
            </span>
            <h3
              id="article-modal-title"
              className="mt-2 text-2xl font-extrabold text-[#111111] dark:text-white"
            >
              {selectedArticle.title}
            </h3>
            <p className="mt-1 text-xs text-[#555555] dark:text-[#A1A1AA]">{selectedArticle.date}</p>
            <p className="mt-5 whitespace-pre-line text-base leading-relaxed text-[#555555] dark:text-[#D4D4D8]">
              {selectedArticle.content}
            </p>
          </div>
        </div>
      )}
    </section>
  )
}
