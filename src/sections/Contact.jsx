import { useState } from 'react'
import emailjs from '@emailjs/browser'
import {
  Mail,
  MapPin,
  Send,
  Loader2,
  CircleCheck,
  CircleAlert,
  Info,
} from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'
import Reveal from '../components/Reveal.jsx'
import Button from '../components/Button.jsx'
import { GitHubIcon, LinkedInIcon } from '../components/BrandIcons.jsx'
import { site } from '../data/site'

// EmailJS configuration. Create a .env file (see .env.example) with:
//   VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY
// Until configured, the form clearly states it needs configuration and falls
// back to the visitor's email client via a prefilled mailto link.
const env = import.meta.env
const emailjsConfig = {
  serviceId: env.VITE_EMAILJS_SERVICE_ID,
  templateId: env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: env.VITE_EMAILJS_PUBLIC_KEY,
}
const emailjsReady = Boolean(
  emailjsConfig.serviceId && emailjsConfig.templateId && emailjsConfig.publicKey,
)

const INITIAL_FORM = { name: '', email: '', subject: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success | error | unconfigured

  const setField = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Please enter your name.'
    if (!form.email.trim()) {
      next.email = 'Please enter your email.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.'
    }
    if (!form.message.trim()) next.message = 'Please enter a message.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    if (!emailjsReady) {
      setStatus('unconfigured')
      return
    }

    setStatus('sending')
    try {
      await emailjs.send(
        emailjsConfig.serviceId,
        emailjsConfig.templateId,
        {
          from_name: form.name,
          from_email: form.email,
          subject: form.subject || 'Portfolio contact form',
          message: form.message,
        },
        { publicKey: emailjsConfig.publicKey },
      )
      setStatus('success')
      setForm(INITIAL_FORM)
    } catch (err) {
      console.error('EmailJS send failed:', err)
      setStatus('error')
    }
  }

  const mailtoHref = `mailto:${site.email}?subject=${encodeURIComponent(
    form.subject || `Portfolio contact from ${form.name || 'a visitor'}`,
  )}&body=${encodeURIComponent(
    `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`,
  )}`

  const inputClass = (hasError) =>
    `w-full rounded-lg border bg-white px-4 py-3 text-[15px] text-ink placeholder:text-ink-soft/70 transition-colors focus:outline-none ${
      hasError
        ? 'border-red-400'
        : 'border-line focus:border-accent'
    }`

  return (
    <section id="contact" className="border-b border-line" aria-label="Contact">
      <div className="mx-auto max-w-site px-5 py-20 md:px-8 md:py-28">
        <Reveal>
          <SectionHeading
            kicker="05 · CONTACT"
            title="Let's Work Together"
            subtitle="I'm currently looking for internship and entry-level opportunities. If you're interested in working with me or have an opportunity, feel free to contact me."
          />
        </Reveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          {/* Contact details */}
          <Reveal>
            <ul className="space-y-4">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-accent"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white text-accent">
                    <Mail size={20} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-xs font-medium uppercase tracking-wide text-ink-soft">
                      Email
                    </span>
                    <span className="mt-0.5 block text-[15px] font-medium text-ink">
                      {site.email}
                    </span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={site.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-accent"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white text-accent">
                    <GitHubIcon size={20} />
                  </span>
                  <span>
                    <span className="block text-xs font-medium uppercase tracking-wide text-ink-soft">
                      GitHub
                    </span>
                    <span className="mt-0.5 block text-[15px] font-medium text-ink">
                      github.com/rajan-maharjan
                    </span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={site.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-accent"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white text-accent">
                    <LinkedInIcon size={20} />
                  </span>
                  <span>
                    <span className="block text-xs font-medium uppercase tracking-wide text-ink-soft">
                      LinkedIn
                    </span>
                    <span className="mt-0.5 block text-[15px] font-medium text-ink">
                      linkedin.com/in/rajan-maharjan
                    </span>
                  </span>
                </a>
              </li>
              <li className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white text-accent">
                  <MapPin size={20} aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-xs font-medium uppercase tracking-wide text-ink-soft">
                    Location
                  </span>
                  <span className="mt-0.5 block text-[15px] font-medium text-ink">
                    {site.location}
                  </span>
                </span>
              </li>
            </ul>
          </Reveal>

          {/* Contact form */}
          <Reveal delay={120}>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-line bg-white p-6 md:p-8"
            >
              {!emailjsReady && (
                <div
                  role="note"
                  className="mb-5 flex gap-3 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800"
                >
                  <Info size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <p>
                    Email delivery is not configured yet. Fill in your EmailJS
                    credentials in a <code className="font-mono">.env</code>{' '}
                    file (see <code className="font-mono">.env.example</code>),
                    or send your message via the email button below.
                  </p>
                </div>
              )}

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-sm font-medium text-ink"
                  >
                    Name <span className="text-accent">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={setField('name')}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="Your name"
                    className={inputClass(errors.name)}
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-xs text-red-600">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-sm font-medium text-ink"
                  >
                    Email <span className="text-accent">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={setField('email')}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="you@example.com"
                    className={inputClass(errors.email)}
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1.5 text-xs text-red-600">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-sm font-medium text-ink"
                >
                  Subject <span className="text-ink-soft">(optional)</span>
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={setField('subject')}
                  placeholder="What is this about?"
                  className={inputClass(false)}
                />
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-sm font-medium text-ink"
                >
                  Message <span className="text-accent">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={form.message}
                  onChange={setField('message')}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  placeholder="Tell me about your opportunity or project..."
                  className={`${inputClass(errors.message)} resize-y`}
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-xs text-red-600">
                    {errors.message}
                  </p>
                )}
              </div>

              {status === 'success' && (
                <p
                  role="status"
                  className="mt-5 flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-700"
                >
                  <CircleCheck size={18} aria-hidden="true" />
                  Thank you! Your message has been sent. I'll get back to you
                  soon.
                </p>
              )}
              {status === 'error' && (
                <p
                  role="alert"
                  className="mt-5 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                >
                  <CircleAlert size={18} aria-hidden="true" />
                  Something went wrong while sending your message. Please try
                  again or email me directly.
                </p>
              )}
              {status === 'unconfigured' && (
                <div
                  role="alert"
                  className="mt-5 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800"
                >
                  <p>
                    The form is not connected to an email service yet. Use the
                    button below to send your message through your email
                    client, or email me directly at{' '}
                    <a className="font-medium underline" href={`mailto:${site.email}`}>
                      {site.email}
                    </a>
                    .
                  </p>
                </div>
              )}

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Button
                  type="submit"
                  disabled={status === 'sending'}
                  className="sm:min-w-[180px]"
                >
                  {status === 'sending' ? (
                    <>
                      <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={15} aria-hidden="true" />
                      Send Message
                    </>
                  )}
                </Button>

                {status === 'unconfigured' && (
                  <Button
                    href={mailtoHref}
                    variant="outline"
                    className="sm:min-w-[180px]"
                  >
                    <Mail size={15} aria-hidden="true" />
                    Open in Email Client
                  </Button>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
