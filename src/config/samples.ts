/**
 * The sample data of the pictures of the home page - names of files and folders, masks of filters. Data, not text
 * of the interface: the same in every language, not translated (`translate="no"` in the markup).
 */

/** The kind of a row of the differences - its mark and color (the diff of the app). */
export type DiffKind = 'added' | 'modified' | 'deleted' | 'same' | 'excluded' | 'conflict';

export interface SampleRow {
  name: string;
  kind: DiffKind;
  folder?: boolean;
  /** The depth in the tree: 0 - the root of the pair. */
  depth?: number;
}

/** The first screen: the two folders of a pair - what the source has and what the destination will get. */
export const HERO_SOURCE: readonly SampleRow[] = [
  { name: 'trip-2026', kind: 'added', folder: true },
  { name: 'report.pdf', kind: 'modified' },
  { name: 'notes.md', kind: 'same' },
];

export const HERO_DESTINATION: readonly SampleRow[] = [
  { name: 'trip-2026', kind: 'added', folder: true },
  { name: 'report.pdf', kind: 'modified' },
  { name: 'notes.md', kind: 'same' },
  { name: 'old-draft.tmp', kind: 'deleted' },
];

/** The pair of the sample of the differences. */
export const DIFF_PAIR = { source: 'Photos', destination: 'Backup' } as const;

/** The tree of the sample of the differences. */
export const DIFF_TREE: readonly SampleRow[] = [
  { name: 'trip-2026', kind: 'added', folder: true },
  { name: 'beach.jpg', kind: 'added', depth: 1 },
  { name: 'album.json', kind: 'modified' },
  { name: 'cache', kind: 'excluded', folder: true },
  { name: 'blurry.jpg', kind: 'deleted' },
];

/** The files of the samples of the modes: one way - a new file, both ways - a conflict. */
export const MODE_SAMPLES = { oneWay: 'photo.jpg', twoWay: 'budget.xlsx' } as const;

/** The file of the sample of where a deleted file goes. */
export const SAFETY_FILE = 'report.pdf';

/** The masks of the sample of the filters. */
export const FILTER_MASKS = ['*.tmp', 'node_modules/', '.git/', 'Thumbs.db'] as const;
