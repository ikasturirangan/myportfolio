import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeftIcon } from '@radix-ui/react-icons'
import { ProjectMedia } from '@/components/project-media'
import { PROJECTS } from '../../data'
import { EARLIER_CASE_STUDIES } from '../earlier-case-studies'
import { RECENT_CASE_STUDIES } from '../recent-case-studies'

type CaseStudy = {
  context: string
  sections: readonly {
    title: string
    paragraphs: readonly string[]
  }[]
}

type ProjectPageProps = {
  params: Promise<{ slug: string }>
}

const CASE_STUDIES: Record<string, CaseStudy | undefined> = {
  ...RECENT_CASE_STUDIES,
  ...EARLIER_CASE_STUDIES,
}

export const dynamicParams = false

export function generateStaticParams() {
  return PROJECTS.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params
  const project = PROJECTS.find((item) => item.slug === slug)
  if (!project) notFound()

  return {
    title: project.name,
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}` },
  }
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params
  const project = PROJECTS.find((item) => item.slug === slug)
  if (!project) notFound()

  const study = CASE_STUDIES[slug]
  if (!study) throw new Error(`Missing case study for ${slug}`)

  const indexLink = `/projects#${project.legacyAnchor ?? project.slug}`

  return (
    <main>
      <Link
        href={indexLink}
        className="mb-6 inline-flex items-center gap-1.5 text-sm text-zinc-600 underline-offset-4 hover:underline dark:text-zinc-400"
      >
        <ArrowLeftIcon aria-hidden="true" />
        All projects
      </Link>

      <article className="space-y-8">
        <header className="space-y-2.5">
          <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
            {study.context}
          </p>
          <h1 className="text-3xl font-medium text-zinc-900 sm:text-4xl dark:text-zinc-50">
            {project.name}
          </h1>
          <p className="leading-relaxed text-zinc-600 dark:text-zinc-400">
            {project.description}
          </p>
        </header>

        {project.video && (
          <div className="rounded-2xl bg-zinc-50/40 p-1 ring-1 ring-zinc-200/50 ring-inset dark:bg-zinc-950/40 dark:ring-zinc-800/50">
            <ProjectMedia
              src={project.video}
              alt={project.mediaAlt ?? project.name}
            />
          </div>
        )}

        <section className="space-y-3 rounded-xl border border-zinc-200 bg-zinc-50/60 p-4 sm:p-5 dark:border-zinc-800 dark:bg-zinc-900/40">
          <h2 className="text-lg font-medium">Project highlights</h2>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
            {project.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </section>

        {study.sections.map((section) => (
          <section key={section.title} className="space-y-3">
            <h2 className="text-xl font-medium text-zinc-900 dark:text-zinc-50">
              {section.title}
            </h2>
            {section.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="leading-relaxed text-zinc-600 dark:text-zinc-400"
              >
                {paragraph}
              </p>
            ))}
          </section>
        ))}

        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-sm underline underline-offset-4"
          >
            Project website
          </a>
        )}
      </article>
    </main>
  )
}
