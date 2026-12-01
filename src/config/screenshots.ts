/**
 * The screenshots of the app - the page /screenshots: a set per platform, the shots in their order (the first - the
 * lead, shown large). The files - src/assets/screenshots/<set>/<shot>.png (PNG sources; the build makes AVIF / WebP
 * of them); the captions - keys `screenshots.<set>.<shot>` of the dictionaries. A missing file - the build fails.
 */
import type { ImageMetadata } from 'astro';
import type { MessageKey } from '../i18n/locales';

const FILES = import.meta.glob<{ default: ImageMetadata }>('../assets/screenshots/*/*.png', {
  eager: true,
});

export type ScreenshotSetId = 'desktop';

export interface Screenshot {
  id: string;
  image: ImageMetadata;
  caption: MessageKey;
}

export interface ScreenshotSet {
  id: ScreenshotSetId;
  /** The platform - a brand, not translated. */
  name: string;
  icon: string;
  shots: Screenshot[];
}

function shotsOf(set: ScreenshotSetId, ids: readonly string[]): Screenshot[] {
  return ids.map((id) => {
    const file = FILES[`../assets/screenshots/${set}/${id}.png`];
    if (!file) throw new Error(`screenshots: no ${set}/${id}.png`);
    return { id, image: file.default, caption: `screenshots.${set}.${id}` as MessageKey };
  });
}

export const SCREENSHOTS: readonly ScreenshotSet[] = [
  {
    id: 'desktop',
    name: 'Windows',
    icon: 'simple-icons:windows',
    shots: shotsOf('desktop', [
      'sync-profile',
      'filters',
      'settings-sync-options',
      'settings-about',
    ]),
  },
];
