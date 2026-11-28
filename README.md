# tensorboy2.github.io

Personal academic homepage, built with [Astro](https://astro.build) and deployed to GitHub Pages.

## Editing content

All content lives in `src/data/`; you should rarely need to touch the pages themselves.

| File | What it holds |
|---|---|
| `profile.ts` | Name, position, bio, research interests, contact links, CV PDF path |
| `cv.ts` | Education, research and other experience, skills |
| `publications.ts` | Papers, preprints, theses, talks (newest first) |
| `projects.ts` | Demo projects and the "just for fun" section |

Empty fields in `profile.ts` are not rendered. To offer a PDF CV, put it at `public/cv.pdf` and set `cvPdf: '/cv.pdf'`.

## Development

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # type-checks, then builds to dist/
```

## Deployment

Pushing to `master` runs `.github/workflows/deploy.yml`, which builds and publishes the site.
Repo settings → Pages → Source must be set to **GitHub Actions**.
