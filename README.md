# Alex Morgan — Nuxt personal profile

A responsive two-page personal website built with **Nuxt 4**, **Vue 3**, and **Tailwind CSS 4**. Alex Morgan is a fictional, editable sample identity; the education, location, languages, and email are examples.

## Run locally

Requires Node.js 22.22.3+, 24.15.0+, or 26+ and npm (Node 24.15+ recommended).

```bash
npm ci
npm run dev
```

Open the local address printed by Nuxt. Visit `/` for Home and `/profile` for Profile.

```bash
npm run generate  # static production site in .output/public
npm run build     # server build, if preferred
npm run preview   # preview a production server build
```

For a static deployment, upload `.output/public` to a static web host. Both page routes are prerendered. No environment variables, accounts, API keys, or database are needed.

## Explore the folders

```text
alex-morgan/
├── app/
│   ├── app.vue                    # NuxtLayout + NuxtPage
│   ├── assets/
│   │   └── css/main.css            # Tailwind import, colors, global styles
│   ├── components/
│   │   ├── AppIcon.vue             # Reusable SVG icons
│   │   ├── SiteHeader.vue          # Shared menu and active page styling
│   │   └── SiteFooter.vue          # Shared footer
│   ├── layouts/
│   │   └── default.vue             # Common page shell
│   └── pages/
│       ├── index.vue               # Homepage → /
│       └── profile.vue             # Personal profile → /profile
├── public/
│   ├── avatar.svg                  # Original local illustrated avatar
│   ├── favicon.svg
│   └── fonts/
│       ├── dm-sans.ttf             # Locally hosted DM Sans font
│       └── OFL.txt                 # Font license
├── .gitignore
├── nuxt.config.ts                 # Nuxt + Tailwind Vite plugin configuration
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

- **app/pages**: Nuxt creates routes automatically from these Vue files. `index.vue` contains the welcome message, introduction, avatar, and links; `profile.vue` contains personal information, education, skills, interests, and hobbies.
- **app/components**: Small reusable pieces used by multiple pages. Nuxt auto-imports them by name.
- **app/layouts**: `default.vue` wraps both pages in the same header, navigation, footer, and responsive container.
- **public**: Static files served directly from the site root. For example, `public/avatar.svg` is available at `/avatar.svg`.

## Personalize it

1. Change the sample name and introduction in `app/pages/index.vue`.
2. Change personal details, education, skills, and hobbies in `app/pages/profile.vue`.
3. Update the name in `SiteHeader.vue`, `SiteFooter.vue`, and page titles/metadata in `nuxt.config.ts` and the pages.
4. Replace `public/avatar.svg` with your image, then update the `src` and descriptive `alt` text in both pages.
5. Adjust the shared color variables in `app/assets/css/main.css`.

Navigation uses `NuxtLink` for client-side routing, active-page states, and direct page links. Styling uses compiled Tailwind utilities and a small set of shared CSS rules. The layout includes a skip link, semantic headings, visible keyboard focus, reduced-motion support, and responsive grids.

## Submission files

The source ZIP includes this README, the lockfile, all Vue/configuration files, and local assets. It excludes dependencies, generated output, Git metadata, hosting identity, and download archives. The accompanying screenshots show Home, Profile, and the source folder structure.

## Credits

The SVG avatar and favicon were created for this example. DM Sans is by Colophon Foundry and other contributors, distributed under the SIL Open Font License; see `public/fonts/OFL.txt`.
