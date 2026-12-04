import { useState } from 'react'
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react'
import { useRevealOnScroll } from '../hooks/useRevealOnScroll'

const INITIAL_FORM = { name: '', email: '', subject: '', message: '' }

export default function Contact({ profile }) {
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | success | error
  const { ref, isVisible } = useRevealOnScroll()

  const validate = () => {
    const next = {}
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).'
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.'
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      next.subject = 'Please add a short subject.'
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Message must be at least 10 characters.'
    }
    return next
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      const firstInvalidField = ['name', 'email', 'subject', 'message'].find(
        (field) => validationErrors[field]
      )
      if (firstInvalidField) {
        document.getElementById(`contact-${firstInvalidField}`)?.focus()
      }
      return
    }

    setStatus('submitting')
    // Ready for Formspree / EmailJS endpoint via VITE_FORMSPREE_ENDPOINT
    const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT
    try {
      if (endpoint) {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(form),
        })
        if (!res.ok) throw new Error('Submission failed')
      } else {
        await new Promise((resolve) => setTimeout(resolve, 500))
      }
      setStatus('success')
      setForm(INITIAL_FORM)
    } catch {
      setStatus('error')
    }
  }

  return (
    <section
      id="contact"
      ref={ref}
      className={`reveal-section ${isVisible ? 'is-visible' : ''} bg-[#F7F7F7] py-20 sm:py-24 dark:bg-[#0D0D0F]`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F05A28]">
            Get in Touch
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#111111] sm:text-4xl dark:text-white">
            Contact Me
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Direct Contact Info */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-lg bg-white p-6 dark:bg-[#17171A]">
              <h3 className="text-lg font-bold text-[#111111] dark:text-white">
                Let&apos;s build something together
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#555555] dark:text-[#A1A1AA]">
                Available for freelance projects, internships, and full-time frontend roles.
              </p>

              <div className="mt-6 space-y-4 text-sm">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#F05A28]/12 text-[#F05A28]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs text-[#555555] dark:text-[#A1A1AA]">Email</p>
                    <a
                      href={`mailto:${profile.email}`}
                      className="font-semibold text-[#111111] transition hover:text-[#F05A28] dark:text-white dark:hover:text-[#F05A28]"
                    >
                      {profile.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#F05A28]/12 text-[#F05A28]">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs text-[#555555] dark:text-[#A1A1AA]">Phone</p>
                    <span className="font-semibold text-[#111111] dark:text-white">
                      {profile.phone}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#F05A28]/12 text-[#F05A28]">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs text-[#555555] dark:text-[#A1A1AA]">Location</p>
                    <span className="font-semibold text-[#111111] dark:text-white">
                      {profile.location}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Validated Form */}
          <div className="lg:col-span-7">
            <form
              name="contact"
              method="POST"
              data-netlify="true"
              onSubmit={handleSubmit}
              noValidate
              className="rounded-lg bg-white p-6 sm:p-8 dark:bg-[#17171A]"
            >
              <input type="hidden" name="form-name" value="contact" />
              {status === 'success' && (
                <div
                  role="status"
                  className="mb-6 flex items-center gap-3 rounded-lg bg-[#F05A28]/12 p-4 text-sm font-medium text-[#F05A28]"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0" />
                  <span>Thanks! Your message has been sent successfully.</span>
                </div>
              )}

              {status === 'error' && (
                <div
                  role="alert"
                  className="mb-6 rounded-lg bg-red-500/10 p-4 text-sm font-medium text-red-600 dark:text-red-400"
                >
                  Something went wrong sending your message. Please try again.
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#111111] dark:text-[#E4E4E7]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                    placeholder="Your name"
                    className="w-full rounded-lg bg-[#F7F7F7] px-3.5 py-2.5 text-sm text-[#111111] outline-none transition focus:ring-2 focus:ring-[#F05A28]/40 dark:bg-[#0D0D0F] dark:text-white"
                  />
                  {errors.name && (
                    <p id="name-error" className="mt-1 text-xs text-red-500">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#111111] dark:text-[#E4E4E7]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    placeholder="you@example.com"
                    className="w-full rounded-lg bg-[#F7F7F7] px-3.5 py-2.5 text-sm text-[#111111] outline-none transition focus:ring-2 focus:ring-[#F05A28]/40 dark:bg-[#0D0D0F] dark:text-white"
                  />
                  {errors.email && (
                    <p id="email-error" className="mt-1 text-xs text-red-500">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#111111] dark:text-[#E4E4E7]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'subject-error' : undefined}
                  placeholder="Project inquiry"
                  className="w-full rounded-lg bg-[#F7F7F7] px-3.5 py-2.5 text-sm text-[#111111] outline-none transition focus:ring-2 focus:ring-[#F05A28]/40 dark:bg-[#0D0D0F] dark:text-white"
                />
                {errors.subject && (
                  <p id="subject-error" className="mt-1 text-xs text-red-500">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#111111] dark:text-[#E4E4E7]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  placeholder="Tell me about your project..."
                  className="w-full rounded-lg bg-[#F7F7F7] px-3.5 py-2.5 text-sm text-[#111111] outline-none transition focus:ring-2 focus:ring-[#F05A28]/40 dark:bg-[#0D0D0F] dark:text-white"
                />
                {errors.message && (
                  <p id="message-error" className="mt-1 text-xs text-red-500">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#F05A28] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#d94d1f] disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
