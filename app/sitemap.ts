import type { MetadataRoute } from 'next'
import { WEBSITE_URL } from '@/lib/constants'
import { BLOG_POSTS, PROJECTS } from './data'

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '/',
    '/projects',
    ...PROJECTS.map((project) => `/projects/${project.slug}`),
    ...BLOG_POSTS.map((post) => post.link),
  ]
  return paths.map((path) => ({
    url: new URL(path, WEBSITE_URL).toString(),
  }))
}
