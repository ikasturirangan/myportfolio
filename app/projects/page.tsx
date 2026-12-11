import Link from 'next/link'
import { ArrowLeftIcon } from '@radix-ui/react-icons'
import { ProjectMedia } from '@/components/project-media'
import { PROJECTS } from '../data'

export const metadata = {
  title: 'Projects',
  description:
    'Kasturirangan Iyengar’s work in medical device hardware, test equipment, sensors, and mechanical design.',
  alternates: { canonical: '/projects' },
}

export default function ProjectsPage() {
  return (
    <main className="space-y-10 sm:space-y-12">
      <section className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <h1 className="text-2xl font-medium text-zinc-900 dark:text-zinc-50">
            Projects
          </h1>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
          >
            <ArrowLeftIcon className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to home</span>
          </Link>
        </div>
        <p className="text-zinc-600 dark:text-zinc-400">
          Mechanical design, prototypes, simulations, and bench testing from my
          work at NYU, in industry, and in research labs.
        </p>
      </section>

      <section className="grid grid-cols-1 gap-10">
        {PROJECTS.map((project) => (
          <article key={project.id} id={project.id} className="scroll-mt-6 space-y-3">
            {project.video ? (
              <div className="relative rounded-2xl bg-zinc-50/40 p-1 ring-1 ring-zinc-200/50 ring-inset dark:bg-zinc-950/40 dark:ring-zinc-800/50">
                <ProjectMedia
                  src={project.video}
                  alt={project.mediaAlt ?? project.name}
                />
              </div>
            ) : null}
            <div className="space-y-2.5 px-1">
              <h2 className="text-lg font-medium text-zinc-900 dark:text-zinc-50">
                {project.link ? (
                  <a
                    className="underline-offset-4 hover:underline"
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {project.name}
                  </a>
                ) : (
                  project.name
                )}
              </h2>
              <p className="text-base text-zinc-600 dark:text-zinc-400">
                {project.description}
              </p>
              <ul className="list-disc space-y-1 pl-5 text-sm text-zinc-600 dark:text-zinc-400">
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </section>
    </main>
  )
}
