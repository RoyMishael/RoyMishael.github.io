/** A run of copy: plain text, or a placeholder that Roy still has to write or confirm. */
export interface CopyPart {
  text: string;
  placeholder: boolean;
}

/** Splits copy on square brackets: [text in brackets] is a placeholder. */
export function splitPlaceholders(value: string): CopyPart[] {
  const parts: CopyPart[] = [];
  let last = 0;
  for (const match of value.matchAll(/\[([^[\]]+)\]/g)) {
    const index = match.index ?? 0;
    if (index > last) parts.push({ text: value.slice(last, index), placeholder: false });
    parts.push({ text: match[1] ?? '', placeholder: true });
    last = index + match[0].length;
  }
  if (last < value.length) parts.push({ text: value.slice(last), placeholder: false });
  return parts;
}
