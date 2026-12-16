export const product = {
  name: 'Zeke',
  url: 'https://zeke.pruven.top/',
  description:
    'Stop copying environment files by hand. Zeke installs a Git hook that brings missing, ignored environment files from your main checkout into new worktrees.',
  tags: ['Git worktrees', 'Node.js / Bun', 'CLI'],
  install: 'bun add --dev @pruven/zeke\nbun --bun zeke install',
} as const;

export const rtboard = {
  name: 'rtboard',
  url: 'https://rtboard.pruven.top/',
  repository: 'https://github.com/pruven/rtboard',
  description:
    'Collect notes, drawings, links and playable media on an infinite canvas. Boards stay in your browser, with no account required. Export a board as shareable HTML.',
  tags: ['Infinite canvas', 'Media embeds', 'Local-first'],
  features: [
    'Collect notes, drawings and links on one canvas',
    'Play supported video and social embeds inline',
    'Export shareable HTML or editable board files',
  ],
} as const;

export const products = [product, rtboard] as const;
