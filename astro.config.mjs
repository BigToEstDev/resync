// @ts-check
import { defineConfig, envField } from 'astro/config';
import icon from 'astro-icon';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  output: 'static',
  // GitHub Pages of the repository `BigToEstDev/resync`: https://bigtoestdev.github.io/resync/
  site: 'https://bigtoestdev.github.io',
  base: '/resync',
  integrations: [icon()],
  // The settings of the site - from `.env` (sample: .env.example) or the environment of CI; checked at build time.
  env: {
    schema: {
      PUBLIC_GITHUB_APP_URL: envField.string({
        context: 'client',
        access: 'public',
        url: true,
        startsWith: 'https://github.com/',
      }),
      // The donation page on Boosty - the payment happens there; the site only leads to it
      PUBLIC_BOOSTY_URL: envField.string({
        context: 'client',
        access: 'public',
        url: true,
        startsWith: 'https://boosty.to/',
      }),
      // The API of GitHub - the releases of the app (downloads, installers) at build time; not in the pages.
      GH_API_URL: envField.string({
        context: 'server',
        access: 'public',
        url: true,
        startsWith: 'https://',
      }),
      // The raw files of GitHub - CHANGELOG.md of the app (the news of /releases) at build time; not in the pages.
      GH_RAW_URL: envField.string({
        context: 'server',
        access: 'public',
        url: true,
        startsWith: 'https://',
      }),
      // Optional: the token of GitHub for the releases at build time (CI - the token of the run); without it the
      // API gives 60 requests an hour. Never in the pages.
      GITHUB_TOKEN: envField.string({
        context: 'server',
        access: 'secret',
        optional: true,
      }),
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
