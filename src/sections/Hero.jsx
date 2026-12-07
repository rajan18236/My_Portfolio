import { ArrowRight, Download, Mail, ChevronDown } from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from '../components/BrandIcons.jsx'
import Button from '../components/Button.jsx'
import { site } from '../data/site'
import { heroTechs } from '../data/skills'

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-line"
      aria-label="Introduction"
    >
      <div className="mx-auto grid max-w-site gap-12 px-5 pb-20 pt-16 md:px-8 md:pb-28 md:pt-24 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        {/* Left: introduction */}
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 font-mono text-xs font-medium text-accent">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Available for internship opportunities
          </p>

          <h1 className="mt-6 text-[34px] font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[60px]">
            Hi, I'm <span className="text-accent">Rajan</span>
            <br />
            Maharjan.
          </h1>

          <p className="mt-4 font-mono text-lg font-medium text-ink sm:text-xl">
            Junior <span className="text-accent">MERN Stack</span> Developer
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
            I'm an aspiring Full Stack Developer passionate about building
            modern, responsive, and user-friendly web applications. I enjoy
            working with React, Node.js, Express.js, and MongoDB to turn ideas
            into practical solutions.
          </p>

          {/* Technology highlights */}
          <ul className="mt-6 flex flex-wrap gap-2">
            {heroTechs.map((tech) => (
              <li
                key={tech}
                className="rounded-md border border-line bg-white px-3 py-1.5 font-mono text-[13px] font-medium text-ink"
              >
                {tech}
              </li>
            ))}
          </ul>

          {/* CTAs */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button href="#projects">
              Explore My Projects
              <ArrowRight size={16} aria-hidden="true" />
            </Button>
            <Button href={site.resume} download variant="dark">
              <Download size={16} aria-hidden="true" />
              Download Resume
            </Button>
          </div>

          {/* Socials */}
          <ul className="mt-8 flex items-center gap-3" aria-label="Social profiles">
            <li>
              <a
                href={site.socials.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-line text-ink transition-colors hover:border-ink hover:bg-surface"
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
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-line text-ink transition-colors hover:border-ink hover:bg-surface"
              >
                <LinkedInIcon size={18} />
              </a>
            </li>
            <li>
              <a
                href={`mailto:${site.email}`}
                aria-label="Send an email"
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-line text-ink transition-colors hover:border-ink hover:bg-surface"
              >
                <Mail size={18} aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>

        {/* Right: minimal decorative composition */}
        <div
          className="relative hidden h-[380px] select-none lg:block"
          aria-hidden="true"
        >
          {/* horizontal bars */}
          <div className="absolute left-0 top-10 h-3 w-56 rounded-full bg-decor" />
          <div className="absolute left-6 top-20 h-3 w-36 rounded-full bg-accent" />
          <div className="absolute left-0 top-56 h-3 w-40 rounded-full bg-decor" />
          <div className="absolute left-10 top-66 h-3 w-64 rounded-full bg-accent/80" />

          {/* geometric shapes */}
          <div className="absolute right-10 top-6 h-24 w-24 rounded-2xl border-2 border-ink" />
          <div className="absolute right-24 top-20 h-10 w-10 rounded-full bg-accent" />
          <div className="absolute right-6 bottom-16 h-16 w-16 rounded-lg bg-decor" />
          <div className="absolute bottom-8 right-32 h-24 w-24 rounded-full border-2 border-accent" />

          {/* mono metadata */}
          <div className="absolute bottom-0 left-4 font-mono text-xs leading-relaxed text-ink-soft">
            <p>{`> whoami`}</p>
            <p>{`> stack: [react, node, express, mongodb]`}</p>
            <p>{`> status: "open to internships"`}</p>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        aria-label="Scroll to the About section"
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 text-ink-soft transition-colors hover:text-accent md:block"
      >
        <ChevronDown size={22} className="animate-bounce" aria-hidden="true" />
      </a>
    </section>
  )
}
