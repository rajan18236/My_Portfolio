import { ExternalLink, Check } from 'lucide-react'
import { GitHubIcon } from './BrandIcons.jsx'
import Button from './Button.jsx'

/**
 * Featured project card. Live demo and repository buttons only render when
 * real URLs exist (null values hide the button instead of linking nowhere).
 */
export default function ProjectCard({ project }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:border-ink/25 hover:shadow-[0_12px_32px_rgba(17,24,39,0.08)]">
      {/* Screenshot */}
      <div className="relative aspect-16/10 overflow-hidden border-b border-line bg-surface">
        <img
          src={project.screenshot}
          alt={`${project.title} screenshot`}
          loading="lazy"
          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col p-6 md:p-7">
        <h3 className="text-xl font-semibold text-ink">{project.title}</h3>

        <p className="mt-2.5 flex-1 text-[15px] leading-relaxed text-ink-soft">
          {project.description}
        </p>

        {/* Implemented features */}
        {project.features?.length > 0 && (
          <ul className="mt-4 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            {project.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2 text-[13px] text-ink-soft"
              >
                <Check
                  size={14}
                  className="mt-0.5 shrink-0 text-accent"
                  aria-hidden="true"
                />
                {feature}
              </li>
            ))}
          </ul>
        )}

        {/* Technology badges */}
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies used">
          {project.technologies.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-xs font-medium text-ink"
            >
              {tech}
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          {project.liveUrl ? (
            <Button
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 text-sm"
            >
              <ExternalLink size={15} aria-hidden="true" />
              Live Demo
            </Button>
          ) : (
            <span
              title="Live demo URL will be added once the project is deployed"
              className="inline-flex cursor-not-allowed items-center gap-2 rounded-lg border border-dashed border-line px-4 py-2 text-sm font-semibold text-ink-soft"
            >
              <ExternalLink size={15} aria-hidden="true" />
              Live Demo
            </span>
          )}

          {project.repoUrl ? (
            <Button
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              variant="outline"
              className="px-4 py-2 text-sm"
            >
              <GitHubIcon size={15} />
              Repository
            </Button>
          ) : (
            <span
              title="Repository URL will be added once the code is public"
              className="inline-flex cursor-not-allowed items-center gap-2 rounded-lg border border-dashed border-line px-4 py-2 text-sm font-semibold text-ink-soft"
            >
              <GitHubIcon size={15} />
              Repository
            </span>
          )}
        </div>
      </div>
    </article>
  )
}
