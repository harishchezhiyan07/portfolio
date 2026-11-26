import { useState } from 'react'
import {
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from './SocialIcons'
import SectionHeading from './SectionHeading'

export default function Contact({ personal }) {
  const [copiedField, setCopiedField] = useState('')
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [formFeedback, setFormFeedback] = useState('')

  const handleCopy = async (value, fieldName) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedField(fieldName)
      setTimeout(() => setCopiedField(''), 2000)
    } catch {
      setCopiedField('')
    }
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormState((prev) => ({ ...prev, [name]: value }))
    if (formFeedback) setFormFeedback('')
  }

  const buildMailtoHref = () => {
    const subject =
      formState.subject.trim() ||
      `Portfolio Inquiry from ${formState.name.trim() || 'Recruiter'}`
    const body = [
      `Name: ${formState.name.trim()}`,
      `Email: ${formState.email.trim()}`,
      '',
      formState.message.trim(),
    ].join('\n')

    return `mailto:${personal.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      setFormFeedback('Please fill in your name, email address, and message.')
      return
    }

    window.location.href = buildMailtoHref()
    setFormFeedback(
      'Opening your default email app with the pre-filled message.'
    )
  }

  const handleCopyMessage = async () => {
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      setFormFeedback('Please fill in your name, email address, and message first.')
      return
    }

    const formattedMessage = [
      `To: ${personal.email}`,
      `Subject: ${formState.subject.trim() || `Portfolio Inquiry from ${formState.name.trim()}`}`,
      `From: ${formState.name.trim()} (${formState.email.trim()})`,
      '',
      formState.message.trim(),
    ].join('\n')

    try {
      await navigator.clipboard.writeText(formattedMessage)
      setFormFeedback('Message details copied to your clipboard.')
    } catch {
      setFormFeedback('Unable to access clipboard. Use "Open in Email App" instead.')
    }
  }

  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get in Touch"
          title="Contact & Links"
          description="Reach out directly by email, phone, or connect on LinkedIn and GitHub."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact Info Column */}
          <div className="space-y-4 lg:col-span-5">
            {/* Email Card */}
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-zinc-900/60 p-5">
              <div className="flex min-w-0 items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-500/10 text-sky-400">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-zinc-400">Email</p>
                  <a
                    href={`mailto:${personal.email}`}
                    className="block truncate text-sm font-semibold text-white hover:text-sky-300"
                  >
                    {personal.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(personal.email, 'email')}
                aria-label="Copy email address"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-zinc-950 text-zinc-300 transition-colors hover:border-white/25 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                {copiedField === 'email' ? (
                  <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>

            {/* Phone Card */}
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-zinc-900/60 p-5">
              <div className="flex min-w-0 items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-400/25 bg-emerald-500/10 text-emerald-400">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-zinc-400">Phone</p>
                  <a
                    href={personal.phoneHref}
                    className="block text-sm font-semibold text-white hover:text-emerald-300"
                  >
                    {personal.phone}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(personal.phone, 'phone')}
                aria-label="Copy phone number"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-zinc-950 text-zinc-300 transition-colors hover:border-white/25 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                {copiedField === 'phone' ? (
                  <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>

            {/* Location Card */}
            <div className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-zinc-900/60 p-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-300">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-medium text-zinc-400">Location</p>
                <p className="text-sm font-semibold text-white">
                  {personal.location}
                </p>
              </div>
            </div>

            {/* Social Links */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-zinc-900/60 px-4 py-3.5 text-sm font-semibold text-zinc-200 transition-colors hover:border-sky-400/35 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <LinkedInIcon className="h-4 w-4 text-sky-400" />
                LinkedIn
              </a>
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-zinc-900/60 px-4 py-3.5 text-sm font-semibold text-zinc-200 transition-colors hover:border-sky-400/35 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <GitHubIcon className="h-4 w-4 text-zinc-200" />
                GitHub
              </a>
            </div>
          </div>

          {/* Direct Message Composer */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-white/10 bg-zinc-900/60 p-6 sm:p-8 lg:col-span-7"
          >
            <h3 className="text-lg font-semibold text-white">
              Send a Quick Message
            </h3>
            <p className="mt-1 text-sm text-zinc-400">
              Compose an inquiry below to open directly in your email client or
              copy to clipboard.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-medium text-zinc-300"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={formState.name}
                  onChange={handleChange}
                  placeholder="Recruiter or Hiring Manager"
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 transition-colors focus:border-sky-400 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-medium text-zinc-300"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={formState.email}
                  onChange={handleChange}
                  placeholder="name@company.com"
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 transition-colors focus:border-sky-400 focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-subject"
                className="block text-xs font-medium text-zinc-300"
              >
                Subject (Optional)
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={formState.subject}
                onChange={handleChange}
                placeholder="Frontend Developer / Billing Accountant Opportunity"
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 transition-colors focus:border-sky-400 focus:outline-none"
              />
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-message"
                className="block text-xs font-medium text-zinc-300"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                value={formState.message}
                onChange={handleChange}
                placeholder="Share role details, interview availability, or project questions..."
                className="mt-1.5 w-full resize-y rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 transition-colors focus:border-sky-400 focus:outline-none"
              />
            </div>

            {formFeedback && (
              <p
                role="status"
                aria-live="polite"
                className="mt-4 rounded-xl border border-sky-400/25 bg-sky-500/10 px-4 py-2.5 text-xs font-medium text-sky-200"
              >
                {formFeedback}
              </p>
            )}

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-sky-400 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-sky-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                Open in Email App
              </button>

              <button
                type="button"
                onClick={handleCopyMessage}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <Copy className="h-4 w-4" aria-hidden="true" />
                Copy Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
