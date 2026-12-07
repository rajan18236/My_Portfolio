import SectionHeading from '../components/SectionHeading.jsx'
import Reveal from '../components/Reveal.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import { projects } from '../data/projects'

export default function Projects() {
  return (
    <section
      id="projects"
      className="border-b border-line"
      aria-label="Featured projects"
    >
      <div className="mx-auto max-w-site px-5 py-20 md:px-8 md:py-28">
        <Reveal>
          <SectionHeading
            kicker="03 · PROJECTS"
            title="Featured Projects"
            subtitle="Some of the projects I've built while learning and improving my development skills."
          />
        </Reveal>

        <div className="mt-12 grid gap-7 md:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={index * 120}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
