'use client'
import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { Spotlight } from '@/components/ui/spotlight'
import { Magnetic } from '@/components/ui/magnetic'
import Link from 'next/link'
import { AnimatedBackground } from '@/components/ui/animated-background'
import {
  PROJECTS,
  WORK_EXPERIENCE,
  BLOG_POSTS,
  EMAIL,
  SOCIAL_LINKS,
  EDUCATION,
  ACTIVITIES,
} from './data'

const VARIANTS_CONTAINER = {
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const VARIANTS_SECTION = {
  visible: { opacity: 1 },
}

const TRANSITION_SECTION = {
  duration: 0.3,
}

const FEATURED_PROJECTS = PROJECTS.slice(0, 4)

function MagneticSocialLink({
  children,
  link,
}: {
  children: ReactNode
  link: string
}) {
  return (
    <Magnetic springOptions={{ bounce: 0 }} intensity={0.3}>
      <a
        href={link}
        className="group relative inline-flex shrink-0 items-center gap-[1px] rounded-full bg-zinc-100 px-2.5 py-1 text-sm text-black transition-colors duration-200 hover:bg-zinc-950 hover:text-zinc-50 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700"
      >
        {children}
        <svg
          width="15"
          height="15"
          viewBox="0 0 15 15"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-3 w-3"
        >
          <path
            d="M3.64645 11.3536C3.45118 11.1583 3.45118 10.8417 3.64645 10.6465L10.2929 4L6 4C5.72386 4 5.5 3.77614 5.5 3.5C5.5 3.22386 5.72386 3 6 3L11.5 3C11.6326 3 11.7598 3.05268 11.8536 3.14645C11.9473 3.24022 12 3.36739 12 3.5L12 9.00001C12 9.27615 11.7761 9.50001 11.5 9.50001C11.2239 9.50001 11 9.27615 11 9.00001V4.70711L4.35355 11.3536C4.15829 11.5488 3.84171 11.5488 3.64645 11.3536Z"
            fill="currentColor"
            fillRule="evenodd"
            clipRule="evenodd"
          ></path>
        </svg>
      </a>
    </Magnetic>
  )
}

export default function Personal() {
  return (
    <motion.main
      className="space-y-14 sm:space-y-16"
      variants={VARIANTS_CONTAINER}
      initial={false}
      animate="visible"
    >
      <motion.section
        variants={VARIANTS_SECTION}
        transition={TRANSITION_SECTION}
      >
        <h1 className="text-2xl font-medium text-zinc-900 dark:text-zinc-50">
          Mechanical design, prototyping, and test
        </h1>
        <p className="mt-3 leading-relaxed text-zinc-600 dark:text-zinc-400">
          I’m a mechanical engineering graduate student at NYU Tandon,
          graduating in May 2027. My work spans medical device hardware,
          experimental test equipment, and sensor integration.
        </p>
        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm">
          <a
            className="underline underline-offset-4"
            href="/kasturirangan-iyengar-resume.pdf"
          >
            Résumé (PDF)
          </a>
          <a className="underline underline-offset-4" href={`mailto:${EMAIL}`}>
            Email me
          </a>
        </div>
      </motion.section>

      <motion.section
        variants={VARIANTS_SECTION}
        transition={TRANSITION_SECTION}
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2.5">
          <h2 className="text-lg font-medium">Featured Projects</h2>
          <Link
            href="/projects"
            className="text-sm text-zinc-600 underline-offset-4 hover:underline dark:text-zinc-400"
          >
            View all projects
          </Link>
        </div>
        <ul className="grid gap-2.5 sm:grid-cols-2">
          {FEATURED_PROJECTS.map((project) => (
            <li key={project.slug} className="min-w-0">
              <Link
                className="flex h-full items-center rounded-xl border border-zinc-200 px-4 py-3 text-sm transition-colors hover:bg-zinc-50 focus-visible:outline-2 dark:border-zinc-800 dark:hover:bg-zinc-900"
                href={`/projects/${project.slug}`}
              >
                {project.name}
              </Link>
            </li>
          ))}
        </ul>
      </motion.section>

      <motion.section
        variants={VARIANTS_SECTION}
        transition={TRANSITION_SECTION}
      >
        <h2 className="mb-5 text-lg font-medium">Work Experience</h2>
        <div className="flex flex-col space-y-2.5">
          {WORK_EXPERIENCE.map((job) => {
            const content = (
              <>
                <Spotlight
                  className="from-zinc-900 via-zinc-800 to-zinc-700 blur-2xl dark:from-zinc-100 dark:via-zinc-200 dark:to-zinc-50"
                  size={64}
                />
                <div className="relative h-full w-full rounded-[15px] bg-white p-4 dark:bg-zinc-950">
                  <div className="flex w-full flex-col gap-3">
                    <div className="flex w-full flex-col gap-1 md:flex-row md:items-start md:justify-between">
                      <div>
                        <h3 className="font-normal text-zinc-900 dark:text-zinc-100">
                          {job.title}
                        </h3>
                        <p className="text-sm text-zinc-500 dark:text-zinc-400">
                          {job.company}
                        </p>
                      </div>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400">
                        {job.start} - {job.end}
                      </p>
                    </div>
                    <ul className="list-disc space-y-1 pl-5 text-sm text-zinc-600 dark:text-zinc-400">
                      {job.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </>
            )

            return job.link ? (
              <a
                className="relative overflow-hidden rounded-2xl bg-zinc-300/30 p-[1px] dark:bg-zinc-600/30"
                href={job.link}
                target="_blank"
                rel="noopener noreferrer"
                key={job.id}
              >
                {content}
              </a>
            ) : (
              <div
                className="relative overflow-hidden rounded-2xl bg-zinc-300/30 p-[1px] dark:bg-zinc-600/30"
                key={job.id}
              >
                {content}
              </div>
            )
          })}
        </div>
      </motion.section>

      <motion.section
        variants={VARIANTS_SECTION}
        transition={TRANSITION_SECTION}
      >
        <h2 className="mb-5 text-lg font-medium">Technical Skills</h2>
        <dl className="space-y-3 text-sm">
          <div>
            <dt className="font-medium">Mechanical design</dt>
            <dd className="mt-1 text-zinc-600 dark:text-zinc-400">
              SolidWorks, Siemens NX, Fusion 360, Autodesk Inventor, GD&amp;T,
              tolerance stack-up, DFM/DFA
            </dd>
          </div>
          <div>
            <dt className="font-medium">Prototyping and test</dt>
            <dd className="mt-1 text-zinc-600 dark:text-zinc-400">
              CNC machining, FDM 3D printing, CMM inspection, universal testing
              machines, sensor calibration
            </dd>
          </div>
          <div>
            <dt className="font-medium">Simulation and controls</dt>
            <dd className="mt-1 text-zinc-600 dark:text-zinc-400">
              ANSYS Mechanical and Fluent, OpenLB, ParaView, Python, C/C++,
              MATLAB/Simulink, field-oriented motor control
            </dd>
          </div>
        </dl>
      </motion.section>

      <motion.section
        variants={VARIANTS_SECTION}
        transition={TRANSITION_SECTION}
      >
        <h2 className="mb-5 text-lg font-medium">Education</h2>
        <div className="flex flex-col space-y-2.5">
          {EDUCATION.map((edu) => (
            <a
              className="relative overflow-hidden rounded-2xl bg-zinc-300/30 p-[1px] dark:bg-zinc-600/30"
              href={edu.link}
              target="_blank"
              rel="noopener noreferrer"
              key={edu.id}
            >
              <Spotlight
                className="from-zinc-900 via-zinc-800 to-zinc-700 blur-2xl dark:from-zinc-100 dark:via-zinc-200 dark:to-zinc-50"
                size={64}
              />
              <div className="relative h-full w-full rounded-[15px] bg-white p-4 dark:bg-zinc-950">
                <div className="flex w-full flex-col gap-2 md:flex-row md:items-start md:justify-between">
                  <div className="space-y-1">
                    <h3 className="font-normal text-zinc-900 dark:text-zinc-100">
                      {edu.degree}
                    </h3>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">
                      {edu.institution}
                    </p>
                  </div>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 md:text-right">
                    {edu.start} - {edu.end}
                  </p>
                </div>
              </div>
            </a>
          ))}
        </div>
      </motion.section>

      <motion.section
        variants={VARIANTS_SECTION}
        transition={TRANSITION_SECTION}
      >
        <h2 className="mb-3 text-lg font-medium">Blog</h2>
        <div className="flex flex-col space-y-1">
          <AnimatedBackground
            enableHover
            className="h-full w-full rounded-lg bg-zinc-100 dark:bg-zinc-900/80"
            transition={{
              type: 'spring',
              bounce: 0,
              duration: 0.2,
            }}
          >
            {BLOG_POSTS.map((post) => (
              <Link
                key={post.uid}
                className="-mx-3 rounded-xl px-3 py-2.5"
                href={post.link}
                data-id={post.uid}
              >
                <div className="flex flex-col space-y-1">
                  <h3 className="font-normal dark:text-zinc-100">
                    {post.title}
                  </h3>
                  <p className="text-zinc-500 dark:text-zinc-400">
                    {post.description}
                  </p>
                </div>
              </Link>
            ))}
          </AnimatedBackground>
        </div>
      </motion.section>

      {ACTIVITIES.length > 0 && (
        <motion.section
          variants={VARIANTS_SECTION}
          transition={TRANSITION_SECTION}
        >
          <h2 className="mb-3 text-lg font-medium">Activities</h2>
          <div className="flex flex-col space-y-1">
            <AnimatedBackground
              enableHover
              className="h-full w-full rounded-lg bg-zinc-100 dark:bg-zinc-900/80"
              transition={{
                type: 'spring',
                bounce: 0,
                duration: 0.2,
              }}
            >
              {ACTIVITIES.map((activity) => (
                <div
                  key={activity.id}
                  className="-mx-3 rounded-xl px-3 py-2.5"
                  data-id={activity.id}
                >
                  <h3 className="font-normal dark:text-zinc-100">
                    {activity.title}
                  </h3>
                  <p className="text-zinc-500 dark:text-zinc-400">
                    {activity.description}
                  </p>
                </div>
              ))}
            </AnimatedBackground>
          </div>
        </motion.section>
      )}

      <motion.section
        variants={VARIANTS_SECTION}
        transition={TRANSITION_SECTION}
      >
        <h2 className="mb-5 text-lg font-medium">Connect</h2>
        <p className="mb-5 text-zinc-600 dark:text-zinc-400 leading-relaxed">
          Feel free to contact me at{' '}
          <a className="underline dark:text-zinc-300" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
        </p>
        <div className="flex flex-wrap items-center justify-start gap-2.5">
          {SOCIAL_LINKS.map((link) => (
            <MagneticSocialLink key={link.label} link={link.link}>
              {link.label}
            </MagneticSocialLink>
          ))}
        </div>
      </motion.section>
    </motion.main>
  )
}
