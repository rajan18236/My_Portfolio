import {
  GraduationCap,
  BookOpen,
  Terminal,
  Server,
  Database,
  LayoutTemplate,
  Rocket,
} from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'
import Reveal from '../components/Reveal.jsx'

const LEARNING_ITEMS = [
  {
    icon: Terminal,
    text: 'MERN Stack Development',
  },
  {
    icon: LayoutTemplate,
    text: 'Frontend development with React',
  },
  {
    icon: Server,
    text: 'Backend development with Node.js and Express',
  },
  {
    icon: Database,
    text: 'MongoDB database management',
  },
  {
    icon: Rocket,
    text: 'Building practical full-stack projects',
  },
]

export default function Education() {
  return (
    <section
      id="education"
      className="border-b border-line bg-surface"
      aria-label="Education and learning journey"
    >
      <div className="mx-auto max-w-site px-5 py-20 md:px-8 md:py-28">
        <Reveal>
          <SectionHeading
            kicker="04 · EDUCATION"
            title="Education & Learning"
            subtitle="My formal education and the path I'm taking to become a full stack developer."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {/* Education card */}
          <Reveal>
            <div className="h-full rounded-2xl border border-line bg-white p-6 md:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-surface text-accent">
                  <GraduationCap size={22} aria-hidden="true" />
                </span>
                <h3 className="text-lg font-semibold text-ink">Education</h3>
              </div>

              <p className="mt-6 text-[17px] font-semibold text-ink">
                Bachelor of Computer Applications (BCA)
              </p>
              <p className="mt-1 text-[15px] text-ink-soft">
                Janamaitri Campus
              </p>
              <p className="mt-3 inline-block rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-xs font-medium text-ink">
                Kathmandu, Nepal
              </p>
              <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                Studying computer applications with a focus on programming,
                databases, web technologies, and software development
                fundamentals.
              </p>
            </div>
          </Reveal>

          {/* Learning journey card */}
          <Reveal delay={120}>
            <div className="h-full rounded-2xl border border-line bg-white p-6 md:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-surface text-accent">
                  <BookOpen size={22} aria-hidden="true" />
                </span>
                <h3 className="text-lg font-semibold text-ink">
                  Learning Journey
                </h3>
              </div>

              <ul className="mt-6 space-y-3">
                {LEARNING_ITEMS.map(({ icon: Icon, text }) => (
                  <li
                    key={text}
                    className="flex items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3"
                  >
                    <Icon
                      size={18}
                      className="shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span className="text-[15px] text-ink">{text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
