/**
 * The look of a kind of difference - one place for every picture of the home page: the mark (an icon) and the
 * colors - the diff tokens of the palette (global.css: --color-diff-*), as in the diff of the app.
 */
import type { DiffKind } from '../../../config/samples';

interface DiffLook {
  icon: string;
  /** The color of the mark and the text. */
  text: string;
  /** The tint of the row. */
  row: string;
}

export const DIFF_LOOK: Record<DiffKind, DiffLook> = {
  added: {
    icon: 'material-symbols:add-circle-outline-rounded',
    text: 'text-diff-added',
    row: 'bg-diff-added/10',
  },
  modified: {
    icon: 'material-symbols:change-circle-outline-rounded',
    text: 'text-diff-modified',
    row: 'bg-diff-modified/10',
  },
  deleted: {
    icon: 'material-symbols:do-not-disturb-on-outline-rounded',
    text: 'text-diff-deleted',
    row: 'bg-diff-deleted/10',
  },
  conflict: {
    icon: 'material-symbols:error-outline-rounded',
    text: 'text-diff-conflict',
    row: 'bg-diff-conflict/10',
  },
  excluded: {
    icon: 'material-symbols:block-rounded',
    text: 'text-muted-foreground',
    row: '',
  },
  same: {
    icon: 'material-symbols:check-circle-outline-rounded',
    text: 'text-muted-foreground',
    row: '',
  },
};

export const FOLDER_ICON = 'material-symbols:folder-outline-rounded';
export const FILE_ICON = 'material-symbols:draft-outline-rounded';
