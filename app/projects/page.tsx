import Link from 'next/link'
import { ArrowLeftIcon, ArrowRightIcon } from '@radix-ui/react-icons'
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

      <ul className="space-y-3">
        {PROJECTS.map((project) => (
          <li
            key={project.slug}
            id={project.legacyAnchor ?? project.slug}
            className="scroll-mt-6"
          >
            <Link
              href={`/projects/${project.slug}`}
              className="group block rounded-xl border border-zinc-200 p-4 transition-colors hover:bg-zinc-50 focus-visible:outline-2 dark:border-zinc-800 dark:hover:bg-zinc-900"
              aria-labelledby={`${project.slug}-title`}
            >
              <div className="flex items-start justify-between gap-3">
                <h2
                  id={`${project.slug}-title`}
                  className="text-lg font-medium text-zinc-900 underline-offset-4 group-hover:underline dark:text-zinc-50"
                >
                  {project.name}
                </h2>
                <ArrowRightIcon
                  className="mt-1.5 shrink-0 text-zinc-500"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {project.description}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}
