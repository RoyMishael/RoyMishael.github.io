import type { IllustrationKey } from '../../lib/illustrations';
import GateArt from './GateArt.astro';
import MemoryArt from './MemoryArt.astro';
import GitOpsArt from './GitOpsArt.astro';
import RightSizingArt from './RightSizingArt.astro';
import PathArt from './PathArt.astro';
import PluginArt from './PluginArt.astro';
import ContributorArt from './ContributorArt.astro';
import OwnershipArt from './OwnershipArt.astro';

export const illustrations = {
  gate: GateArt,
  memory: MemoryArt,
  gitops: GitOpsArt,
  rightsizing: RightSizingArt,
  path: PathArt,
  plugin: PluginArt,
  contributor: ContributorArt,
  ownership: OwnershipArt,
} satisfies Record<IllustrationKey, unknown>;
