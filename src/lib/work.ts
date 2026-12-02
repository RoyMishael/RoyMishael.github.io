import { getCollection, type CollectionEntry } from 'astro:content';

export type WorkEntry = CollectionEntry<'work'>;

/** Every work entry, in the order of the work index. */
export async function getWork(): Promise<WorkEntry[]> {
  const entries = await getCollection('work');
  return entries.sort((a, b) => a.data.order - b.data.order);
}

/** An entry with a Markdown body has its own page. */
export const hasPage = (entry: WorkEntry): boolean => Boolean(entry.body?.trim());

/** Where an entry lives: its own page, or its block in the work index. */
export const hrefOf = (entry: WorkEntry): string => (hasPage(entry) ? `/work/${entry.id}/` : `/#${entry.id}`);

/** The tag under a title: how far along the piece is, or once published, what it is. An article without its own page is an Article Preview. */
export function tagOf(entry: WorkEntry): string {
  if (entry.data.status === 'in-progress') return 'In Progress';
  if (entry.data.status === 'coming-soon') return 'Coming Soon';
  if (entry.data.kind === 'Article' && hasPage(entry) === false) return 'Article Preview';
  return entry.data.kind ?? '';
}
