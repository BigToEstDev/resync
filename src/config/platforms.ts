/**
 * The platforms of the app (resync-app README: Platforms) and the installers of each - by the extension of the file
 * of a release (the bundles of Tauri: `ReSync_1.0.0_x64-setup.exe`, `…_aarch64.dmg`, `…_amd64.AppImage`). One place
 * for the home page and the releases. Names are brands - not translated.
 */
export type PlatformId = 'windows' | 'macos' | 'linux';

export interface Platform {
  id: PlatformId;
  name: string;
  icon: string;
  /** Built and tested on it (resync-app README); not tested yet - «not tested» on the tile. */
  tested: boolean;
  /** The installers of this platform among the files of a release - in the order they are offered. */
  extensions: readonly string[];
}

export const PLATFORMS: readonly Platform[] = [
  {
    id: 'windows',
    name: 'Windows',
    icon: 'simple-icons:windows',
    tested: true,
    extensions: ['.exe', '.msi'],
  },
  {
    id: 'macos',
    name: 'macOS',
    icon: 'simple-icons:apple',
    tested: false,
    extensions: ['.dmg'],
  },
  {
    id: 'linux',
    name: 'Linux',
    icon: 'simple-icons:linux',
    tested: false,
    extensions: ['.AppImage', '.deb', '.rpm'],
  },
];

/** The platform of a file of a release by its extension; not an installer (`.sig`, `latest.json`) - `undefined`. */
export function platformOf(fileName: string): Platform | undefined {
  return PLATFORMS.find((platform) => platform.extensions.some((ext) => fileName.endsWith(ext)));
}

/** The extension of an installer as it is known (`.AppImage`); not an installer - `undefined`. */
export function installerExtension(fileName: string): string | undefined {
  return PLATFORMS.flatMap((platform) => platform.extensions).find((ext) => fileName.endsWith(ext));
}
