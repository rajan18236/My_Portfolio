import { Mail, MapPin } from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from './BrandIcons.jsx'
import { site } from '../data/site'

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto flex max-w-site flex-col gap-8 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-8">
        <div>
          <p className="font-mono text-[15px] font-semibold text-ink">
            {site.brand}
          </p>
          <p className="mt-1 text-sm text-ink-soft">
            Building modern web applications.
          </p>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-ink-soft">
            <MapPin size={14} aria-hidden="true" />
            {site.location}
          </p>
        </div>

        <ul className="flex items-center gap-4" aria-label="Social links">
          <li>
            <a
              href={site.socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-line bg-white text-ink transition-colors hover:border-ink"
            >
              <GitHubIcon size={18} />
            </a>
          </li>
          <li>
            <a
              href={site.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-line bg-white text-ink transition-colors hover:border-ink"
            >
              <LinkedInIcon size={18} />
            </a>
          </li>
          <li>
            <a
              href={`mailto:${site.email}`}
              aria-label="Send an email"
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-line bg-white text-ink transition-colors hover:border-ink"
            >
              <Mail size={18} aria-hidden="true" />
            </a>
          </li>
        </ul>
      </div>

      <div className="border-t border-line">
        <p className="mx-auto max-w-site px-5 py-4 text-center text-[13px] text-ink-soft md:px-8">
          © 2026 Rajan Maharjan. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
