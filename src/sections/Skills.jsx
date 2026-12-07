import {
  CodeXml,
  Server,
  Database,
  Wrench,
} from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'
import Reveal from '../components/Reveal.jsx'
import { skillCategories } from '../data/skills'

const ICONS = { CodeXml, Server, Database, Wrench }

export default function Skills() {
  return (
    <section
      id="skills"
      className="border-b border-line bg-surface"
      aria-label="Technical skills"
    >
      <div className="mx-auto max-w-site px-5 py-20 md:px-8 md:py-28">
        <Reveal>
          <SectionHeading
            kicker="02 · SKILLS"
            title="Technical Skills"
            subtitle="Technologies and tools I use to build web applications."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skillCategories.map((category, index) => {
            const CategoryIcon = ICONS[category.icon]
            return (
              <Reveal key={category.id} delay={index * 90}>
                <div className="h-full rounded-2xl border border-line bg-white p-6 transition-colors duration-200 hover:border-accent/50">
                  <div className="flex items-center gap-3">
                    {CategoryIcon && (
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface text-accent">
                        <CategoryIcon size={20} aria-hidden="true" />
                      </span>
                    )}
                    <h3 className="text-[17px] font-semibold text-ink">
                      {category.title}
                    </h3>
                  </div>

                  <ul className="mt-5 space-y-2.5">
                    {category.skills.map((skill) => (
                      <li key={skill.name}>
                        <p className="font-mono text-[13px] font-medium text-ink">
                          {skill.name}
                        </p>
                        <p className="text-xs text-ink-soft">
                          {skill.level}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
