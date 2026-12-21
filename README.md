# Razim Mammadli’s portfolio

Next.js App Router, TypeScript, Tailwind and GSAP. The build produces a static site in `out/` for [razim021.github.io](https://razim021.github.io/).

## Run locally

Use Node.js 24 and npm. From the repository root, run

```sh
npm ci
npm run dev -- -p 3001
```

Open [localhost:3001](http://localhost:3001/). To check the production export, run

```sh
npm test
npm run build
npx serve out -l 4001 --no-clipboard
```

Open [localhost:4001](http://localhost:4001/). The build runs ESLint and TypeScript checks. Next.js fetches the Google fonts during the build and serves them locally in the export.

## Edit content

Edit [src/content/site.ts](src/content/site.ts). The `site` object holds the home page sections, navigation, contact details and SEO text. Each tagline word has a vector that controls the attention map. Keep all vectors the same length.

The `work` array sets the order on the home page and the previous and next links. Each slug creates a page at `/work/<slug>/`. Its summary supplies the page description. The first item in `results` supplies the share card’s key result. Edit `study` for the role, team, dates and section blocks. Leave `next: []` to keep “What I’d do next” hidden.

The npm dev and build commands run [scripts/images.ts](scripts/images.ts) to draw the share cards in `public/share/` and make PNG icons from [public/favicon.svg](public/favicon.svg). Restart dev after changing the card content or favicon. Generated PNGs are ignored by Git.

## Add media

Create `public/media/` and add the files below. Use these exact lowercase names. Restart dev or rebuild after adding files. Development shows a placeholder for each missing JPG or MP4. Production omits the entire figure and its caption.

| File | Where it appears | Preparation |
| --- | --- | --- |
| `headshot.jpg` | About | Allow for a 4∶5 portrait crop. |
| `toga-home.mp4` | Toga.az on both pages | Use a silent H.264 MP4. Set the actual width and height in `storefront`. |
| `lora-examples.jpg` | LoRA problem | Set the image dimensions in the `lora-examples` block. |
| `aicc-poster.jpg` | AICC results | Set the image dimensions in the `aicc-poster` block. |

Check each description in `alt` or `label` against the final media. Matching WebP files are optional for photos. For the video, an optional `toga-home.jpg` poster gives visitors a still before playback, including when reduced motion is enabled. An optional `toga-home.webm` provides a second format.

## Deploy

Keep **Settings → Pages → Source** set to **GitHub Actions**. Once the site is approved for release, a push to `main` starts [Deploy to GitHub Pages](.github/workflows/deploy.yml). You can also run that workflow manually from Actions on the release branch. Both paths publish the selected commit.

The workflow installs locked dependencies, runs `npm run build`, uploads `out/` and deploys the artifact to the `github-pages` environment. Check the deployment link in the workflow run. The site uses the domain root, directory URLs with trailing slashes, and `out/404.html` for missing pages. Commit source files and media only.
