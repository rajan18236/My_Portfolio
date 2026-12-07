import {
  Globe,
  Palette,
  Braces,
  Atom,
  Hexagon,
  Layers,
  Leaf,
  GitBranch,
  FolderGit2,
  MapPin,
  GraduationCap,
  Briefcase,
  Compass,
} from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'
import Reveal from '../components/Reveal.jsx'
import { aboutTechs } from '../data/skills'

const ICONS = {
  Globe,
  Palette,
  Braces,
  Atom,
  Hexagon,
  Layers,
  Leaf,
  GitBranch,
  FolderGit2,
}

const PERSONAL_INFO = [
  { icon: MapPin, label: 'Location', value: 'Kathmandu, Nepal' },
  {
    icon: GraduationCap,
    label: 'Education',
    value: 'Bachelor of Computer Applications (BCA)',
  },
  { icon: GraduationCap, label: 'College', value: 'Janamaitri Campus' },
  { icon: Briefcase, label: 'Career Level', value: 'Entry-level / Fresher' },
  { icon: Compass, label: 'Career Interest', value: 'Full Stack Development' },
]

export default function About() {
  return (
    <section id="about" className="border-b border-line" aria-label="About me">
      <div className="mx-auto max-w-site px-5 py-20 md:px-8 md:py-28">
        <Reveal>
          <SectionHeading kicker="01 · ABOUT" title="About Me" />
        </Reveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          {/* Left: text */}
          <Reveal>
            <div className="space-y-5 text-[16px] leading-relaxed text-ink-soft">
              <p>
                I'm <strong className="font-semibold text-ink">Rajan Maharjan</strong>,
                an aspiring Full Stack Developer based in Kathmandu, Nepal. I
                enjoy developing modern web applications and working with both
                frontend and backend technologies.
              </p>
              <p>
                I have practical experience building full-stack projects using
                the MERN stack. I'm continuously improving my programming
                skills, learning new technologies, and looking for
                opportunities to contribute to real-world development projects.
              </p>
            </div>

            {/* Personal information */}
            <dl className="mt-8 divide-y divide-line rounded-2xl border border-line bg-surface">
              {PERSONAL_INFO.map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="flex items-start gap-3.5 px-5 py-3.5"
                >
                  <Icon
                    size={18}
                    className="mt-0.5 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-medium uppercase tracking-wide text-ink-soft">
                      {label}
                    </dt>
                    <dd className="mt-0.5 text-[15px] font-medium text-ink">
                      {value}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </Reveal>

          {/* Right: technology illustration */}
          <Reveal delay={120}>
            <div className="relative overflow-hidden rounded-2xl border border-line bg-surface p-6 md:p-8">
              <div
                className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-accent/10"
                aria-hidden="true"
              />
              <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent">
                stack.map()
              </p>
              <p className="mt-2 text-lg font-semibold text-ink">
                Technologies I work with
              </p>

              <ul className="mt-6 grid grid-cols-3 gap-3">
                {aboutTechs.map(({ name, icon }) => {
                  const Icon = ICONS[icon]
                  return (
                    <li
                      key={name}
                      className="group flex flex-col items-center gap-2.5 rounded-xl border border-line bg-white px-2 py-4 transition-colors duration-200 hover:border-accent"
                    >
                      {Icon && (
                        <Icon
                          size={26}
                          className="text-ink transition-colors group-hover:text-accent"
                          aria-hidden="true"
                        />
                      )}
                      <span className="font-mono text-xs font-medium text-ink">
                        {name}
                      </span>
                    </li>
                  )
                })}
              </ul>

              <p className="mt-6 border-t border-line pt-4 font-mono text-xs leading-relaxed text-ink-soft">
                <span className="text-accent">const</span> focus = ["
                <span className="text-ink">full-stack</span>", "
                <span className="text-ink">clean code</span>", "
                <span className="text-ink">practical projects</span>"];
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
