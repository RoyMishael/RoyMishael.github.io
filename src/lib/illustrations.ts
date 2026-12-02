// The drawings a work entry can name in its illustration field. Each key has a component in
// src/components/illustrations/, registered in src/components/illustrations/index.ts.
export const illustrationKeys = ["gate", "memory", "gitops", "rightsizing", "path", "plugin", "contributor", "ownership"] as const;
export type IllustrationKey = (typeof illustrationKeys)[number];
