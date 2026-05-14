# Film Hunters — website redesign

Premium, cinematic redesign of www.filmhunters.cz built with **Astro 5 + Tailwind CSS 3**. Static-site output, ready to deploy anywhere (Netlify, Vercel, S3, plain Nginx).

## Stack

- **Astro 5** — static site generator, ships zero JS by default
- **Tailwind CSS 3** — utility styling
- **i18n** — 7 languages: EN (default), CS, DE, FR, ES, KO, RU
- **Vanilla JS animations** — Intersection Observer reveal, counter, magnetic CTA, mobile menu, project filter, form
- **No external runtime deps** — fonts via Google Fonts CDN, images via Lorem Picsum placeholders (replace before launch)

## Run locally

```bash
npm install        # one-time
npm run dev        # dev server → http://localhost:4321
npm run build      # static build → dist/
npm run preview    # serve the built dist/
```

The default locale (English) is served at `/`. Other languages live at `/cs/`, `/de/`, `/fr/`, `/es/`, `/ko/`, `/ru/`.

## File map

```
src/
  layouts/BaseLayout.astro     HTML shell, fonts, scroll/reveal/magnetic JS
  pages/index.astro            EN root
  pages/[lang]/index.astro     CS/DE/FR/ES/KO/RU static routes
  components/
    Page.astro                 Composes all sections
    Navigation.astro           Sticky nav + mobile menu + LanguageSwitcher
    LanguageSwitcher.astro     Language dropdown
    Hero.astro                 Fullscreen cinematic hero
    Stats.astro                21+/500+/8 animated counters
    About.astro                Studio story + pull quote
    Services.astro             8 service cards (01–08)
    Projects.astro             Featured carousel + filterable grid
    LocationOwners.astro       3 production-type cards
    HowItWorks.astro           3-step process
    Benefits.astro             6 owner benefits
    Team.astro                 8 team members
    Contact.astro              Address, email, phone
    OfferForm.astro            "Offer a location" form
    Footer.astro               Address, sitemap, language picker
  i18n/
    ui.ts                      All UI strings × 7 languages
    utils.ts                   t() helper, language list
  data/
    projects.ts                19 projects with metadata
    team.ts                    8 team members + company info
  styles/global.css            Tailwind + cinematic CSS
public/
  favicon.svg
  robots.txt
```

## Customising

### Replace placeholder photos
`src/data/projects.ts` and `src/data/team.ts` use `picsum.photos` seeded URLs. Replace `image` values with real shot stills, location photos, and team portraits. Recommended sizes:
- Hero / About / Owners / Team / Contact: 1600×1000+
- Project tiles: 1600×1000 (aspect 4:5)
- Team portraits: 900×1200 (aspect 3:4)

### Edit copy
All UI strings live in `src/i18n/ui.ts`. Each language is one flat object with the same keys. The TypeScript type `UIKey` enforces consistency across languages.

### Add / remove projects
Edit `src/data/projects.ts`. Each project has: `id`, `title`, `year`, `kind`, optional `platform`, `international`, `featured`, `blurb`. The `featured: true` flag puts a project into the top horizontal carousel.

### Connect the form
`OfferForm.astro` currently shows a success message client-side. To wire it to a backend, replace the `submit` handler in `src/layouts/BaseLayout.astro` (the `[data-offer-form]` block) with a `fetch()` to your endpoint (Formspree, Netlify Forms, a custom API).

## Deploy to Vercel

1. Go to **https://vercel.com/new**.
2. Click **Import Git Repository** → select **PavelS80/FILMHUNTERS-WEBSITE**. If your GitHub account is not connected, allow Vercel access first.
3. Vercel auto-detects Astro. Settings are already in `vercel.json` (framework, build command, output dir, security headers, cache rules). Just click **Deploy**.
4. After ~90 seconds you get `filmhunters-website.vercel.app`. Add your custom domain `filmhunters.cz` from **Project → Settings → Domains**.

Subsequent `git push` to `main` triggers automatic redeploy.

### Alternative hosts

The `dist/` folder is a self-contained static site:

- **Netlify**: drag the folder into the Netlify dashboard, or `netlify deploy --dir=dist --prod`.
- **GitHub Pages / S3 / Nginx**: upload the contents of `dist/` to your web root.

After switching the production domain, update `site:` in `astro.config.mjs` so `sitemap-index.xml` resolves correctly.

## Production checks

- `npm run build` — clean, ~750 KB, 8 static HTML pages (CS root + 6 locales + 404).
- `npx astro check` — 0 errors, 0 warnings, 0 hints.
- Image audit — 32 projects, all images on disk.
- Security headers wired in `vercel.json`: HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy.
- Long-cache (`max-age=31536000, immutable`) on `/images/` and `/_astro/` paths.
- Custom 404 page.

## Translation notes

EN, CS, DE, FR, ES, RU translations are production-grade and ready for proofreading by a native marketing copywriter. KO is grammatically correct and uses formal register (-합니다); recommend a final pass by a native film-industry copywriter before launch.

## Accessibility

- All interactive elements are keyboard-reachable.
- `prefers-reduced-motion` disables grain, counters, marquee and reveal animations.
- Alt text is present on team and project images.
- Color contrast meets WCAG AA on key text.

## Known TODO before launch

- Replace all `picsum.photos` URLs with production photography.
- Provide a real `/og-image.jpg` (1200×630) in `public/`.
- Wire the form to a real backend (Formspree, Netlify Forms, etc.).
- Add real legal pages: `/privacy`, `/terms`, `/imprint`.
- Set `site` URL in `astro.config.mjs`.
- Add a CMS adapter (e.g. Sanity, Strapi, Contentful) if the team wants to edit projects without redeploys.
