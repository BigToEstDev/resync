/**
 * The releases of the app for the pages - built once per build from GitHub (./github.ts): every published release
 * with its installers (the files of the platforms - config/platforms.ts), their downloads and its entry of
 * `CHANGELOG.md`. Only installers count: not the checksums nor the licenses. A published release without an entry in
 * the changelog - an exception: the build fails.
 */
import { installerExtension, platformOf, type PlatformId } from '../../config/platforms';
import { parseChangelog, type ChangelogEntry } from './changelog';
import { fetchChangelog, fetchReleases, type GithubAsset, type GithubRelease } from './github';

export type { ChangeKind, ChangelogEntry, ChangeSection } from './changelog';

const SHA256_DIGEST = /^sha256:([0-9a-f]{64})$/;

/** An installer of a release: its platform, the file, its type and size, SHA-256 when GitHub gives it. */
export interface ReleaseFile {
  platform: PlatformId;
  name: string;
  /** The extension as it is known: `.exe`, `.AppImage`. */
  type: string;
  size: number;
  url: string;
  sha256: string | undefined;
  downloads: number;
}

export interface Release {
  version: string;
  tag: string;
  /** A test release - never on the home page. */
  prerelease: boolean;
  /** When it was published - ISO date and time. */
  publishedAt: string;
  /** The page of the release on GitHub. */
  pageUrl: string;
  files: ReleaseFile[];
  /** Downloads of the installers of this release. */
  downloads: number;
  /** Its entry of `CHANGELOG.md` - what changed. */
  notes: ChangelogEntry;
}

export interface Releases {
  /** Every published release, newest first. */
  all: Release[];
  /** The last final release (not a test one); none yet - `undefined`. */
  latest: Release | undefined;
  /** Downloads of the installers of every release. */
  downloads: number;
}

function toFile(asset: GithubAsset): ReleaseFile | undefined {
  const platform = platformOf(asset.name);
  const type = installerExtension(asset.name);
  if (!platform || !type) return undefined;
  return {
    platform: platform.id,
    name: asset.name,
    type,
    size: asset.size,
    url: asset.browser_download_url,
    sha256: SHA256_DIGEST.exec(asset.digest ?? '')?.[1],
    downloads: asset.download_count,
  };
}

function toRelease(
  release: GithubRelease,
  changelog: Map<string, ChangelogEntry>,
): Release | undefined {
  if (release.draft || !release.published_at) return undefined;
  const version = release.tag_name.replace(/^v/, '');
  const notes = changelog.get(version);
  if (!notes) throw new Error(`releases: CHANGELOG.md has no ${version}`);
  const files = release.assets
    .map(toFile)
    .filter((file): file is ReleaseFile => file !== undefined);
  return {
    version,
    tag: release.tag_name,
    prerelease: release.prerelease,
    publishedAt: release.published_at,
    pageUrl: release.html_url,
    files,
    downloads: files.reduce((sum, file) => sum + file.downloads, 0),
    notes,
  };
}

/** The releases of the app - a page takes them once and gives them to its sections. */
export async function getReleases(): Promise<Releases> {
  const [releases, changelogText] = await Promise.all([fetchReleases(), fetchChangelog()]);
  const changelog = parseChangelog(changelogText);
  const all = releases
    .map((release) => toRelease(release, changelog))
    .filter((release): release is Release => release !== undefined)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  return {
    all,
    latest: all.find((release) => !release.prerelease && release.files.length > 0),
    downloads: all.reduce((sum, release) => sum + release.downloads, 0),
  };
}
