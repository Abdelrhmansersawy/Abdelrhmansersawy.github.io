import { getCollection } from 'astro:content'
import { isListedPost, toBlogPostSummary } from '@terrazzo/blog'

export async function getSortedPosts() {
  return (await getCollection('blog', isListedPost))
    .map(toBlogPostSummary)
    .sort((a, b) => b.pubDate.localeCompare(a.pubDate))
}

export function writtenOn(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })
}
