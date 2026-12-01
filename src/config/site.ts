/** The facts of the site - one place, not in the markup. Addresses - from the environment (.env.example). */
import { PUBLIC_BOOSTY_URL, PUBLIC_GITHUB_APP_URL } from 'astro:env/client';
import { APP_NAME } from './brand';

export const SITE = {
  /** The name of the app - a brand, not translated (./brand.ts). */
  name: APP_NAME,
  /** The public repository of the app. */
  githubAppUrl: PUBLIC_GITHUB_APP_URL,
  /** Where bugs are reported - the issues of the app repository. */
  issuesUrl: `${PUBLIC_GITHUB_APP_URL}/issues`,
  /** Where vulnerabilities are reported - privately (resync-app README: Reporting a vulnerability). */
  securityUrl: `${PUBLIC_GITHUB_APP_URL}/security/advisories/new`,
  license: 'GPL-3.0',
  /** The donation page on Boosty - the payment is there, not on the site. */
  boostyUrl: PUBLIC_BOOSTY_URL,
} as const;

/** What the app is made with (resync-app README: Repository layout) - brands, not translated. */
export const STACK = [
  { name: 'Rust', icon: 'simple-icons:rust' },
  { name: 'Tauri', icon: 'simple-icons:tauri' },
  { name: 'React', icon: 'simple-icons:react' },
  { name: 'TypeScript', icon: 'simple-icons:typescript' },
] as const;
