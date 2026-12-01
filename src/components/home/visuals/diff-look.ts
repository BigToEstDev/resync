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
  /** The border of a pill of this kind. */
  border: string;
}

export const DIFF_LOOK: Record<DiffKind, DiffLook> = {
  added: {
    icon: 'material-symbols:add-circle-outline-rounded',
    text: 'text-diff-added',
    row: 'bg-diff-added/10',
    border: 'border-diff-added/30',
  },
  modified: {
    icon: 'material-symbols:change-circle-outline-rounded',
    text: 'text-diff-modified',
    row: 'bg-diff-modified/10',
    border: 'border-diff-modified/30',
  },
  deleted: {
    icon: 'material-symbols:do-not-disturb-on-outline-rounded',
    text: 'text-diff-deleted',
    row: 'bg-diff-deleted/10',
    border: 'border-diff-deleted/30',
  },
  conflict: {
    icon: 'material-symbols:error-outline-rounded',
    text: 'text-diff-conflict',
    row: 'bg-diff-conflict/10',
    border: 'border-diff-conflict/30',
  },
  excluded: {
    icon: 'material-symbols:block-rounded',
    text: 'text-muted-foreground',
    row: '',
    border: 'border-border',
  },
  same: {
    icon: 'material-symbols:check-circle-outline-rounded',
    text: 'text-muted-foreground',
    row: '',
    border: 'border-border',
  },
};

export const FOLDER_ICON = 'material-symbols:folder-outline-rounded';
export const FILE_ICON = 'material-symbols:draft-outline-rounded';
