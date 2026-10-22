# Pain Map · 疼痛地图 · 痛みマップ

Tap an approximate pain location on a 2D body map to see which muscles may be involved, the red-flag symptoms that need prompt medical attention, and self-care exercises based on clinical guidelines (text plus simple illustrations). Available in 中文 / English / 日本語, mobile-friendly, works offline.

> ⚠️ This is health information only. It cannot diagnose disease and does not replace an in-person medical consultation.

中文说明见 [README.zh-CN.md](README.zh-CN.md)。

## Features

- **Pick a body area**: front and back 2D body maps with 29 surface regions. Tapping empty space snaps to the nearest region. Up to 3 areas can be selected, with left/right distinguished.
- **Red-flag check**: 59 items in three levels: immediate emergency, same-day medical care, and prompt medical care. Ticking an emergency item shows only emergency guidance.
- **Results**: 34 anatomical muscle references (not identified pain causes), 48 active rehabilitation exercises (7 withdrawn IDs remain readable in existing records), a note that the problem may not be muscular, guideline consensus per body area, and medication safety notes.
- **Detail maps (trial)**: neck, low back and knee maps for patients with some rehab knowledge. Self-drawn local diagrams with finer zones, a source-cited differential list per zone (no diagnosis or ranking), what doctors' tests are for, an imaging-report term explainer with a side-by-side comparison, a printable checklist for the next appointment, and saving to the rehab journal. Not yet clinically reviewed.
- **AI prompt**: generates a prompt from the user's selections to paste into tools such as DeepSeek, Qwen, Kimi, Doubao, Claude, ChatGPT, or Gemini.
- **Privacy**: a purely static front end. No backend, no analytics, and no data is uploaded.

## Development

```bash
npm install
npm run dev              # development server
npm test                 # data integrity tests (all three languages present, no dangling references)
npm run build            # type check + production build → dist/
npm run preview          # preview the production build locally (includes offline cache)
npm run export:content   # export all medical content to one Markdown file (content-export.md) for review
```

Open `/gallery.html` during development to view all pictograms and body maps.

## Deployment

`dist/` contains only static files and can be hosted anywhere static files are served (GitHub Pages, Cloudflare Pages, Netlify, OSS/COS, etc.).

- **GitHub Pages**: `.github/workflows/deploy.yml` tests, builds, and publishes on every push to `master`; pull requests into `master` are tested and built but not published. On first use, set Settings → Pages → Source to “GitHub Actions” (a private repository needs a plan that supports Pages).

## Documentation

- [HANDOFF.md](HANDOFF.md): handover notes covering requirements, architecture, the content data model, maintenance, and known limitations
- [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md): third-party components and licenses (the body diagram is adapted from body-highlighter, MIT)

## Copyright and License

Copyright (c) 2026 Raymond.

This project is released under the [MIT License](LICENSE). Third-party components are used under their own licenses; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

The MIT License provides the software “as is”, without warranty. The health disclaimer above still applies to the content.
